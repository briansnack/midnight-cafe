import { describe, expect, it } from 'vitest';
import { ANGRY_MS, CUSTOMERS, ENTER_MS, LEAVE_MS, SERVED_MS } from '../data/customers';
import { FIRST_SPAWN_MS, LIVES, NIGHT_MS, SEATS, type NightConfig } from '../data/nights';
import { COFFEE_BREW_MS } from '../data/recipes';
import { Night } from './night';

const PATIENCE = CUSTOMERS.ghost.patienceMs;
const config: NightConfig = { goal: 8, spawnEveryMs: 1000, maxExtras: 0, customers: ['ghost'] };

/** random = 0 always orders a plain coffee and takes the first free seat. */
function nightWithWaitingCustomer(overrides: Partial<NightConfig> = {}) {
  const night = new Night({ ...config, spawnEveryMs: Infinity, ...overrides }, () => 0);
  night.update(FIRST_SPAWN_MS);
  night.update(ENTER_MS);
  return { night, customer: night.customers[0]! };
}

describe('coffee', () => {
  it('needs to brew before it reaches the tray', () => {
    const { night } = nightWithWaitingCustomer();
    night.clickIngredient('coffee');
    night.update(COFFEE_BREW_MS - 1);
    expect(night.clickIngredient('coffee')).toBe(false);
    night.update(1);
    expect(night.clickIngredient('coffee')).toBe(true);
    expect(night.tray.base).toBe('coffee');
    expect(night.machine.state).toBe('idle');
  });

  it('stays in the machine while the tray already has a base', () => {
    const { night } = nightWithWaitingCustomer();
    night.clickIngredient('tea');
    night.clickIngredient('coffee');
    night.update(COFFEE_BREW_MS);
    expect(night.clickIngredient('coffee')).toBe(false);
    expect(night.machine.state).toBe('ready');
  });
});

describe('delivery', () => {
  it('pays price plus tip for a correct order, then the customer leaves', () => {
    const { night, customer } = nightWithWaitingCustomer();
    night.tray.base = 'coffee';
    night.deliver(customer);
    expect(customer.state).toBe('served');
    expect(night).toMatchObject({ money: 8, tips: 3, servedCount: 1, tray: { base: null } });
    night.update(SERVED_MS);
    expect(customer.state).toBe('leaving');
    night.update(LEAVE_MS);
    expect(night.customers).toHaveLength(0);
  });

  it('takes 25% of the patience and empties the tray on a wrong order', () => {
    const { night, customer } = nightWithWaitingCustomer();
    night.clickIngredient('tea');
    night.deliver(customer);
    expect(customer.state).toBe('angry');
    expect(customer.patienceRatio).toBeCloseTo(0.75);
    expect(night.tray.base).toBeNull();
    expect(night.lives).toBe(LIVES);
    night.update(ANGRY_MS);
    expect(customer.state).toBe('waiting');
  });

  it('loses the customer when a wrong order uses up the patience', () => {
    const { night, customer } = nightWithWaitingCustomer();
    night.update(PATIENCE * 0.8);
    night.clickIngredient('tea');
    night.deliver(customer);
    expect(night.lives).toBe(LIVES - 1);
    night.update(ANGRY_MS);
    expect(customer.state).toBe('leaving');
    expect(night.lives).toBe(LIVES - 1);
  });

  it('ignores an empty tray', () => {
    const { night, customer } = nightWithWaitingCustomer();
    night.deliver(customer);
    expect(customer.state).toBe('waiting');
  });
});

describe('customers', () => {
  it('never exceed the seats or share one', () => {
    const night = new Night(config, () => 0);
    for (let i = 0; i < 10; i++) night.update(1000);
    expect(night.customers.map((customer) => customer.seat).sort()).toEqual([0, 1, 2]);
    expect(night.customers).toHaveLength(SEATS);
  });

  it('cost a life when patience runs out', () => {
    const { night, customer } = nightWithWaitingCustomer();
    night.update(PATIENCE);
    expect(customer.state).toBe('angry');
    expect(night).toMatchObject({ lives: LIVES - 1, lostCount: 1 });
  });

  it('hide the order after 4 seconds only when they are aliens', () => {
    const alien = nightWithWaitingCustomer({ customers: ['alien'] });
    alien.night.update(3999);
    expect(alien.customer.isOrderVisible).toBe(true);
    alien.night.update(1);
    expect(alien.customer.isOrderVisible).toBe(false);

    const ghost = nightWithWaitingCustomer();
    ghost.night.update(10000);
    expect(ghost.customer.isOrderVisible).toBe(true);
  });

  it('reject invalid state transitions', () => {
    const { customer } = nightWithWaitingCustomer();
    expect(() => customer.transition('entering')).toThrow();
  });
});

describe('end of the night', () => {
  it('is won when the goal is met', () => {
    const { night, customer } = nightWithWaitingCustomer();
    night.tray.base = 'coffee';
    night.deliver(customer);
    night.update(NIGHT_MS);
    expect(night.status).toBe('won');
  });

  it('is lost when the goal is missed', () => {
    const night = new Night({ ...config, spawnEveryMs: Infinity }, () => 0);
    night.update(NIGHT_MS);
    expect(night.status).toBe('missedGoal');
  });

  it('is lost when the lives run out, and then time stops', () => {
    const night = new Night(config, () => 0);
    for (let i = 0; i < 300 && night.status === 'playing'; i++) night.update(100);
    expect(night.status).toBe('outOfLives');
    const { remainingMs } = night;
    night.update(1000);
    expect(night.remainingMs).toBe(remainingMs);
  });
});
