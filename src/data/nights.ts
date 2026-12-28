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
  { goal: 65, spawnEveryMs: 8500, maxExtras: 1, customers: ['ghost'] },
  { goal: 85, spawnEveryMs: 8000, maxExtras: 1, customers: ['ghost', 'ghost', 'vampire'] },
  { goal: 100, spawnEveryMs: 7500, maxExtras: 2, customers: ['ghost', 'vampire', 'cat'] },
  { goal: 110, spawnEveryMs: 6800, maxExtras: 2, customers: ['ghost', 'cat', 'alien', 'alien'] },
  { goal: 130, spawnEveryMs: 5800, maxExtras: 2, customers: ['ghost', 'vampire', 'cat', 'alien'] },
];
