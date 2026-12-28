export type CustomerKind = 'ghost';

export interface CustomerConfig {
  patienceMs: number;
  /** Multiplies the tip. */
  tipMultiplier: number;
}

export const CUSTOMERS: Record<CustomerKind, CustomerConfig> = {
  ghost: { patienceMs: 22000, tipMultiplier: 1 },
};

/** Share of the full patience lost with a wrong order. */
export const WRONG_ORDER_PENALTY = 0.25;

export const ENTER_MS = 900;
export const SERVED_MS = 700;
export const ANGRY_MS = 700;
export const LEAVE_MS = 900;
