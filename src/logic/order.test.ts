import { describe, expect, it } from 'vitest';
import { addToTray, createOrder, emptyTray, matchesOrder } from './order';

describe('tray', () => {
  it('accepts one base and up to two different extras', () => {
    const tray = emptyTray();
    expect(addToTray(tray, 'milk')).toBe(true);
    expect(addToTray(tray, 'milk')).toBe(false);
    expect(addToTray(tray, 'tea')).toBe(true);
    expect(addToTray(tray, 'cocoa')).toBe(false);
    expect(addToTray(tray, 'cinnamon')).toBe(true);
    expect(addToTray(tray, 'stardust')).toBe(false);
    expect(tray).toEqual({ base: 'tea', extras: ['milk', 'cinnamon'] });
  });
});

describe('matchesOrder', () => {
  const order = { base: 'tea', extras: ['milk', 'cinnamon'] } as const;
  const wanted = { base: order.base, extras: [...order.extras] };

  it('ignores the order of the extras', () => {
    expect(matchesOrder({ base: 'tea', extras: ['cinnamon', 'milk'] }, wanted)).toBe(true);
  });

  it('rejects a wrong base, a missing extra and a surplus extra', () => {
    expect(matchesOrder({ base: 'cocoa', extras: ['milk', 'cinnamon'] }, wanted)).toBe(false);
    expect(matchesOrder({ base: 'tea', extras: ['milk'] }, wanted)).toBe(false);
    expect(matchesOrder({ base: 'tea', extras: ['milk'] }, { base: 'tea', extras: [] })).toBe(false);
  });
});

describe('createOrder', () => {
  it('never repeats an extra or exceeds the limit', () => {
    for (let i = 0; i < 500; i++) {
      const { extras } = createOrder(2, Math.random);
      expect(extras.length).toBeLessThanOrEqual(2);
      expect(new Set(extras).size).toBe(extras.length);
    }
  });
});
