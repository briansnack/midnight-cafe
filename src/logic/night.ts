import { FIRST_SPAWN_MS, LIVES, NIGHT_MS, SEATS, type NightConfig } from '../data/nights';
import type { IngredientId } from '../data/recipes';
import { CoffeeMachine } from './coffeeMachine';
import { Customer } from './customer';
import { addToTray, createOrder, emptyTray, isTrayEmpty, matchesOrder, pick, type Random } from './order';
import { orderPrice, orderTip } from './scoring';

export type NightEvent =
  | { type: 'arrived' | 'wrongOrder' | 'lost'; customer: Customer }
  | { type: 'served'; customer: Customer; earned: number };

export type NightStatus = 'playing' | 'won' | 'outOfLives' | 'missedGoal';

/** One night of play. Knows nothing about rendering: the scene feeds it time and clicks. */
export class Night {
  readonly machine = new CoffeeMachine();
  tray = emptyTray();
  customers: Customer[] = [];
  /** Things that happened since the scene last drained this list. */
  events: NightEvent[] = [];
  status: NightStatus = 'playing';
  remainingMs = NIGHT_MS;
  lives = LIVES;
  money = 0;
  tips = 0;
  servedCount = 0;
  lostCount = 0;
  private nextId = 1;
  private spawnMs = FIRST_SPAWN_MS;

  constructor(
    readonly config: NightConfig,
    private readonly random: Random = Math.random,
  ) {}

  update(deltaMs: number): void {
    if (this.status !== 'playing') return;
    this.machine.update(deltaMs);
    for (const customer of this.customers) this.updateCustomer(customer, deltaMs);
    this.customers = this.customers.filter((customer) => !customer.isGone);

    this.spawnMs -= deltaMs;
    if (this.spawnMs <= 0) this.spawn();

    this.remainingMs = Math.max(0, this.remainingMs - deltaMs);
    if (this.lives === 0) this.status = 'outOfLives';
    else if (this.remainingMs === 0) this.status = this.money >= this.config.goal ? 'won' : 'missedGoal';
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
    if (this.status !== 'playing' || customer.state !== 'waiting' || isTrayEmpty(this.tray)) return;
    if (matchesOrder(this.tray, customer.order)) {
      const tip = orderTip(customer.order, customer.kind, customer.patienceRatio);
      const earned = orderPrice(customer.order) + tip;
      this.money += earned;
      this.tips += tip;
      this.servedCount++;
      customer.transition('served');
      this.events.push({ type: 'served', customer, earned });
    } else {
      customer.receiveWrongOrder();
      this.events.push({ type: 'wrongOrder', customer });
      if (customer.patienceMs === 0) this.loseCustomer(customer);
    }
    this.clearTray();
  }

  private updateCustomer(customer: Customer, deltaMs: number): void {
    const wasWaiting = customer.state === 'waiting';
    customer.update(deltaMs);
    if (wasWaiting && customer.state === 'angry') this.loseCustomer(customer);
  }

  private loseCustomer(customer: Customer): void {
    this.lives--;
    this.lostCount++;
    this.events.push({ type: 'lost', customer });
  }

  private spawn(): void {
    const freeSeats = Array.from({ length: SEATS }, (_, seat) => seat).filter(
      (seat) => !this.customers.some((customer) => customer.seat === seat),
    );
    if (freeSeats.length === 0) return;
    this.spawnMs = this.config.spawnEveryMs;
    const customer = new Customer(
      this.nextId++,
      pick(this.config.customers, this.random),
      pick(freeSeats, this.random),
      createOrder(this.config.maxExtras, this.random),
    );
    this.customers.push(customer);
    this.events.push({ type: 'arrived', customer });
  }
}
