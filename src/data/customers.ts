export type CustomerKind = 'ghost' | 'vampire' | 'cat' | 'alien';

export interface CustomerConfig {
  patienceMs: number;
  /** Multiplies the tip. */
  tipMultiplier: number;
  /** The order is hidden after this long. Omit to keep it visible. */
  orderVisibleMs?: number;
}

export const CUSTOMERS: Record<CustomerKind, CustomerConfig> = {
  ghost: { patienceMs: 22000, tipMultiplier: 1 },
  vampire: { patienceMs: 13000, tipMultiplier: 2 },
  cat: { patienceMs: 34000, tipMultiplier: 0.5 },
  alien: { patienceMs: 22000, tipMultiplier: 1, orderVisibleMs: 4000 },
};

/** Share of the full patience lost with a wrong order. */
export const WRONG_ORDER_PENALTY = 0.25;

export const ENTER_MS = 900;
export const SERVED_MS = 700;
export const ANGRY_MS = 700;
export const LEAVE_MS = 900;
