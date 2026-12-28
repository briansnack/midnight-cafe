import { expect, it } from 'vitest';
import { ENTER_MS } from '../data/customers';
import { FIRST_SPAWN_MS } from '../data/nights';
import { COFFEE_BREW_MS } from '../data/recipes';
import { Customer } from './customer';
import { Night } from './night';
import { nextStep } from './tutorial';

it('guides the player through a whole coffee order', () => {
  const night = new Night({ goal: 1, spawnEveryMs: Infinity, maxExtras: 0, customers: ['ghost'] }, () => 0);
  expect(nextStep(night)).toBeNull();
  night.update(FIRST_SPAWN_MS);
  const customer = new Customer(1, 'ghost', 0, { base: 'coffee', extras: ['milk'] });
  night.customers = [customer];
  night.update(ENTER_MS);

  expect(nextStep(night)?.action).toBe('startCoffee');
  night.clickIngredient('coffee');
  expect(nextStep(night)).toEqual({ action: 'add', ingredient: 'milk' });
  night.clickIngredient('milk');
  expect(nextStep(night)?.action).toBe('waitCoffee');
  night.update(COFFEE_BREW_MS);
  expect(nextStep(night)?.action).toBe('takeCoffee');
  night.clickIngredient('coffee');
  expect(nextStep(night)).toEqual({ action: 'deliver', customer });

  night.clickIngredient('cinnamon');
  expect(nextStep(night)?.action).toBe('clearTray');
});
