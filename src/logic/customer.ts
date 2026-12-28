import { ANGRY_MS, ENTER_MS, LEAVE_MS, SERVED_MS, type CustomerKind } from '../data/customers';
import type { Order } from './order';

export type CustomerState = 'entering' | 'waiting' | 'served' | 'angry' | 'leaving';

const TRANSITIONS: Record<CustomerState, readonly CustomerState[]> = {
  entering: ['waiting'],
  waiting: ['served', 'angry'],
  served: ['leaving'],
  angry: ['waiting', 'leaving'],
  leaving: [],
};

export class Customer {
  state: CustomerState = 'entering';
  stateMs = 0;

  constructor(
    readonly id: number,
    readonly kind: CustomerKind,
    readonly seat: number,
    readonly order: Order,
  ) {}

  get isGone(): boolean {
    return this.state === 'leaving' && this.stateMs >= LEAVE_MS;
  }

  transition(next: CustomerState): void {
    if (!TRANSITIONS[this.state].includes(next)) {
      throw new Error(`Invalid customer transition: ${this.state} -> ${next}`);
    }
    this.state = next;
    this.stateMs = 0;
  }

  update(deltaMs: number): void {
    this.stateMs += deltaMs;
    if (this.state === 'entering' && this.stateMs >= ENTER_MS) this.transition('waiting');
    else if (this.state === 'served' && this.stateMs >= SERVED_MS) this.transition('leaving');
    else if (this.state === 'angry' && this.stateMs >= ANGRY_MS) this.transition('waiting');
  }
}
