import { BASES, EXTRAS, MAX_EXTRAS, type BaseId, type ExtraId, type IngredientId } from '../data/recipes';

export type Random = () => number;

export interface Order {
  base: BaseId;
  extras: ExtraId[];
}

export interface Tray {
  base: BaseId | null;
  extras: ExtraId[];
}

export const emptyTray = (): Tray => ({ base: null, extras: [] });

export const isTrayEmpty = (tray: Tray): boolean => tray.base === null && tray.extras.length === 0;

export function isBase(id: IngredientId): id is BaseId {
  return (BASES as readonly string[]).includes(id);
}

/** Adds an ingredient. Returns false, changing nothing, when it does not fit on the tray. */
export function addToTray(tray: Tray, id: IngredientId): boolean {
  if (isBase(id)) {
    if (tray.base !== null) return false;
    tray.base = id;
    return true;
  }
  if (tray.extras.length >= MAX_EXTRAS || tray.extras.includes(id)) return false;
  tray.extras.push(id);
  return true;
}

export function matchesOrder(tray: Tray, order: Order): boolean {
  return (
    tray.base === order.base &&
    tray.extras.length === order.extras.length &&
    order.extras.every((extra) => tray.extras.includes(extra))
  );
}

export function pick<T>(items: readonly T[], random: Random): T {
  return items[Math.floor(random() * items.length)]!;
}

export function createOrder(maxExtras: number, random: Random): Order {
  const extras: ExtraId[] = [];
  const count = Math.floor(random() * (maxExtras + 1));
  while (extras.length < count) {
    extras.push(pick(EXTRAS.filter((extra) => !extras.includes(extra)), random));
  }
  return { base: pick(BASES, random), extras };
}
