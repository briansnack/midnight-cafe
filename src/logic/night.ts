import type { IngredientId } from '../data/recipes';
import { CoffeeMachine } from './coffeeMachine';
import { Customer } from './customer';
import { addToTray, createOrder, emptyTray, isTrayEmpty, matchesOrder, type Random } from './order';

export type NightEvent = { type: 'arrived' | 'served' | 'wrongOrder'; customer: Customer };

/** One night of play. Knows nothing about rendering: the scene feeds it time and clicks. */
export class Night {
  readonly machine = new CoffeeMachine();
  tray = emptyTray();
  customers: Customer[] = [];
  /** Things that happened since the scene last drained this list. */
  events: NightEvent[] = [];
  private nextId = 1;

  constructor(private readonly random: Random = Math.random) {}

  update(deltaMs: number): void {
    this.machine.update(deltaMs);
    for (const customer of this.customers) customer.update(deltaMs);
    this.customers = this.customers.filter((customer) => !customer.isGone);
    if (this.customers.length === 0) this.spawn();
  }

  /** Returns false when the click had no effect. */
  clickIngredient(id: IngredientId): boolean {
    if (id === 'coffee' && this.machine.state !== 'ready') {
      if (this.machine.state === 'brewing') return false;
      this.machine.start();
      return true;
    }
    if (!addToTray(this.tray, id)) return false;
    if (id === 'coffee') this.machine.take();
    return true;
  }

  clearTray(): void {
    this.tray = emptyTray();
  }

  deliver(customer: Customer): void {
    if (customer.state !== 'waiting' || isTrayEmpty(this.tray)) return;
    const correct = matchesOrder(this.tray, customer.order);
    this.clearTray();
    customer.transition(correct ? 'served' : 'angry');
    this.events.push({ type: correct ? 'served' : 'wrongOrder', customer });
  }

  private spawn(): void {
    const customer = new Customer(this.nextId++, 'ghost', 1, createOrder(1, this.random));
    this.customers.push(customer);
    this.events.push({ type: 'arrived', customer });
  }
}
