import { describe, expect, it } from 'vitest';
import type { Order } from './order';
import { orderPrice, orderTip } from './scoring';

const order: Order = { base: 'tea', extras: ['milk', 'stardust'] };

describe('scoring', () => {
  it('charges for the base and each extra', () => {
    expect(orderPrice({ base: 'tea', extras: [] })).toBe(5);
    expect(orderPrice(order)).toBe(9);
  });

  it('tips in proportion to the patience left', () => {
    expect(orderTip(order, 'ghost', 1)).toBe(5);
    expect(orderTip(order, 'ghost', 0.5)).toBe(3);
    expect(orderTip(order, 'ghost', 0)).toBe(0);
  });

  it('doubles the tip of the vampire and halves the one of the cat', () => {
    expect(orderTip(order, 'vampire', 1)).toBe(11);
    expect(orderTip(order, 'cat', 1)).toBe(3);
  });
});
