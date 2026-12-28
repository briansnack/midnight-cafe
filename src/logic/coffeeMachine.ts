import { COFFEE_BREW_MS } from '../data/recipes';

export class CoffeeMachine {
  state: 'idle' | 'brewing' | 'ready' = 'idle';
  remainingMs = 0;

  start(): void {
    if (this.state !== 'idle') return;
    this.state = 'brewing';
    this.remainingMs = COFFEE_BREW_MS;
  }

  /** Returns true on the update in which the coffee becomes ready. */
  update(deltaMs: number): boolean {
    if (this.state !== 'brewing') return false;
    this.remainingMs -= deltaMs;
    if (this.remainingMs > 0) return false;
    this.state = 'ready';
    return true;
  }

  take(): void {
    if (this.state === 'ready') this.state = 'idle';
  }
}
