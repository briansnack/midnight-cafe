import { NIGHTS } from '../data/nights';

export interface Save {
  /** Index of the last night the player may start. */
  unlockedNight: number;
  /** Most money earned in a single night. */
  record: number;
}

/** Reads untrusted text: anything missing or invalid falls back to a new game. */
export function parseSave(text: string | null): Save {
  let data: Partial<Record<keyof Save, unknown>> | null = null;
  try {
    data = JSON.parse(text ?? 'null');
  } catch {
    // Corrupted save.
  }
  const read = (value: unknown, max: number) =>
    Number.isInteger(value) ? Math.min(max, Math.max(0, value as number)) : 0;
  return {
    unlockedNight: read(data?.unlockedNight, NIGHTS.length - 1),
    record: read(data?.record, Number.MAX_SAFE_INTEGER),
  };
}

export function recordNight(save: Save, nightIndex: number, won: boolean, money: number): Save {
  const next = won ? Math.min(nightIndex + 1, NIGHTS.length - 1) : 0;
  return { unlockedNight: Math.max(save.unlockedNight, next), record: Math.max(save.record, money) };
}
