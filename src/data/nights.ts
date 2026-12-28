import type { CustomerKind } from './customers';

export interface NightConfig {
  /** Money needed to pass the night. */
  goal: number;
  /** Time between arrivals. A customer waits outside when the counter is full. */
  spawnEveryMs: number;
  maxExtras: number;
  /** Drawn at random: repeat a kind to make it more common. */
  customers: readonly CustomerKind[];
}

export const NIGHT_MS = 90000;
export const FIRST_SPAWN_MS = 800;
export const SEATS = 3;
export const LIVES = 3;

export const NIGHTS: readonly NightConfig[] = [
  { goal: 60, spawnEveryMs: 8000, maxExtras: 1, customers: ['ghost'] },
];
