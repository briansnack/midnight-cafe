export type BaseId = 'coffee' | 'tea' | 'cocoa';
export type ExtraId = 'milk' | 'cinnamon' | 'whipped' | 'stardust';
export type IngredientId = BaseId | ExtraId;

export const BASES: readonly BaseId[] = ['coffee', 'tea', 'cocoa'];
export const EXTRAS: readonly ExtraId[] = ['milk', 'cinnamon', 'whipped', 'stardust'];

export const MAX_EXTRAS = 2;
export const COFFEE_BREW_MS = 2000;

export const BASE_PRICE = 5;
export const EXTRA_PRICE = 2;
/** Tip for a perfectly patient customer, as a share of the price. */
export const MAX_TIP_SHARE = 0.6;
