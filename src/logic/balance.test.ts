import { describe, expect, it } from 'vitest';
import { NIGHTS } from '../data/nights';
import { Night } from './night';
import type { Random } from './order';
import { nextStep } from './tutorial';

const RUNS = 100;
const STEP_MS = 50;

/** Seeded generator (mulberry32), so that these tests always play the same nights. */
function seeded(seed: number): Random {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Plays a night with one click every clickMs, always helping the least patient customer. */
function play(nightIndex: number, clickMs: number, seed: number): Night {
  const night = new Night(NIGHTS[nightIndex]!, seeded(seed));
  let untilClick = clickMs;
  while (night.status === 'playing') {
    night.update(STEP_MS);
    untilClick -= STEP_MS;
    if (untilClick > 0) continue;
    const waiting = night.customers.filter(({ state }) => state === 'waiting');
    waiting.sort((a, b) => a.patienceMs - b.patienceMs);
    const step = nextStep({ customers: waiting, tray: night.tray, machine: night.machine });
    if (!step || step.action === 'waitCoffee') continue;
    if ('ingredient' in step) night.clickIngredient(step.ingredient);
    else if ('customer' in step) night.deliver(step.customer);
    else night.clearTray();
    untilClick = clickMs;
  }
  return night;
}

function winRate(nightIndex: number, clickMs: number): number {
  const wins = Array.from({ length: RUNS }, (_, seed) => play(nightIndex, clickMs, seed)).filter(
    ({ status }) => status === 'won',
  );
  return wins.length / RUNS;
}

describe('balance', () => {
  it.each(NIGHTS.map((_, i) => i))('night index %i can be won at a comfortable pace', (i) => {
    expect(winRate(i, 1100)).toBeGreaterThan(0.85);
  });

  it('is forgiving on the first night and demanding on the last', () => {
    expect(winRate(0, 2200)).toBeGreaterThan(0.8);
    expect(winRate(4, 2200)).toBeLessThan(0.3);
  });
});
