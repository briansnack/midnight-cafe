import { describe, expect, it } from 'vitest';
import { COFFEE_BREW_MS } from '../data/recipes';
import { ENTER_MS, SERVED_MS } from '../data/customers';
import { Night } from './night';

/** random = 0 always orders a plain coffee. */
function nightWithWaitingCustomer() {
  const night = new Night(() => 0);
  night.update(0);
  night.update(ENTER_MS);
  return { night, customer: night.customers[0]! };
}

describe('Night', () => {
  it('needs the coffee to brew before it reaches the tray', () => {
    const { night } = nightWithWaitingCustomer();
    night.clickIngredient('coffee');
    night.update(COFFEE_BREW_MS - 1);
    expect(night.clickIngredient('coffee')).toBe(false);
    night.update(1);
    expect(night.clickIngredient('coffee')).toBe(true);
    expect(night.tray.base).toBe('coffee');
    expect(night.machine.state).toBe('idle');
  });

  it('serves a correct order and the customer leaves', () => {
    const { night, customer } = nightWithWaitingCustomer();
    night.tray = { base: 'coffee', extras: [] };
    night.deliver(customer);
    expect(customer.state).toBe('served');
    expect(night.tray.base).toBeNull();
    night.update(SERVED_MS);
    expect(customer.state).toBe('leaving');
  });

  it('empties the tray on a wrong order', () => {
    const { night, customer } = nightWithWaitingCustomer();
    night.clickIngredient('tea');
    night.deliver(customer);
    expect(customer.state).toBe('angry');
    expect(night.tray.base).toBeNull();
  });

  it('ignores an empty tray', () => {
    const { night, customer } = nightWithWaitingCustomer();
    night.deliver(customer);
    expect(customer.state).toBe('waiting');
  });

  it('rejects invalid state transitions', () => {
    const { customer } = nightWithWaitingCustomer();
    expect(() => customer.transition('entering')).toThrow();
  });
});
