import { CUSTOMERS, type CustomerKind } from '../data/customers';
import { BASE_PRICE, EXTRA_PRICE, MAX_TIP_SHARE } from '../data/recipes';
import type { Order } from './order';

export const orderPrice = (order: Order): number => BASE_PRICE + order.extras.length * EXTRA_PRICE;

/** patienceRatio goes from 1 (just sat down) to 0 (about to leave). */
export function orderTip(order: Order, kind: CustomerKind, patienceRatio: number): number {
  return Math.round(orderPrice(order) * MAX_TIP_SHARE * patienceRatio * CUSTOMERS[kind].tipMultiplier);
}
