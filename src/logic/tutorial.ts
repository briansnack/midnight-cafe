import type { IngredientId } from '../data/recipes';
import type { Customer } from './customer';
import type { Night } from './night';

export type TutorialStep =
  | { action: 'startCoffee' | 'takeCoffee' | 'add'; ingredient: IngredientId }
  | { action: 'waitCoffee' | 'clearTray' }
  | { action: 'deliver'; customer: Customer };

/** The next useful click for the first customer in line, or null when nobody is waiting. */
export function nextStep({ customers, tray, machine }: Pick<Night, 'customers' | 'tray' | 'machine'>): TutorialStep | null {
  const customer = customers.find(({ state }) => state === 'waiting');
  if (!customer) return null;
  const { base, extras } = customer.order;

  const hasWrongItem = (tray.base !== null && tray.base !== base) || tray.extras.some((id) => !extras.includes(id));
  if (hasWrongItem) return { action: 'clearTray' };

  if (tray.base === null && base === 'coffee') {
    if (machine.state === 'idle') return { action: 'startCoffee', ingredient: 'coffee' };
    if (machine.state === 'ready') return { action: 'takeCoffee', ingredient: 'coffee' };
  } else if (tray.base === null) return { action: 'add', ingredient: base };

  const missing = extras.find((id) => !tray.extras.includes(id));
  if (missing) return { action: 'add', ingredient: missing };
  return tray.base === null ? { action: 'waitCoffee' } : { action: 'deliver', customer };
}
