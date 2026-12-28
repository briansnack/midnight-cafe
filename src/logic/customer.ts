import {
  ANGRY_MS,
  CUSTOMERS,
  ENTER_MS,
  LEAVE_MS,
  SERVED_MS,
  WRONG_ORDER_PENALTY,
  type CustomerKind,
} from '../data/customers';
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
  patienceMs: number;
  private waitedMs = 0;

  constructor(
    readonly id: number,
    readonly kind: CustomerKind,
    readonly seat: number,
    readonly order: Order,
  ) {
    this.patienceMs = CUSTOMERS[kind].patienceMs;
  }

  get patienceRatio(): number {
    return this.patienceMs / CUSTOMERS[this.kind].patienceMs;
  }

  get isOrderVisible(): boolean {
    return this.waitedMs < (CUSTOMERS[this.kind].orderVisibleMs ?? Infinity);
  }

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

  receiveWrongOrder(): void {
    this.losePatience(CUSTOMERS[this.kind].patienceMs * WRONG_ORDER_PENALTY);
    this.transition('angry');
  }

  update(deltaMs: number): void {
    this.stateMs += deltaMs;
    switch (this.state) {
      case 'entering':
        if (this.stateMs >= ENTER_MS) this.transition('waiting');
        break;
      case 'waiting':
        this.waitedMs += deltaMs;
        this.losePatience(deltaMs);
        if (this.patienceMs === 0) this.transition('angry');
        break;
      case 'served':
        if (this.stateMs >= SERVED_MS) this.transition('leaving');
        break;
      case 'angry':
        if (this.stateMs >= ANGRY_MS) this.transition(this.patienceMs > 0 ? 'waiting' : 'leaving');
        break;
    }
  }

  private losePatience(ms: number): void {
    this.patienceMs = Math.max(0, this.patienceMs - ms);
  }
}
