export type BaseId = 'coffee' | 'tea' | 'cocoa';
export type ExtraId = 'milk' | 'cinnamon' | 'whipped' | 'stardust';
export type IngredientId = BaseId | ExtraId;

export const BASES: readonly BaseId[] = ['coffee', 'tea', 'cocoa'];
export const EXTRAS: readonly ExtraId[] = ['milk', 'cinnamon', 'whipped', 'stardust'];

export const MAX_EXTRAS = 2;
export const COFFEE_BREW_MS = 2000;
