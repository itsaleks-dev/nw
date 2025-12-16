import type { OrderItem } from "./types";

export const calcTotal = (items: OrderItem[]): number => items.reduce((sum, i) => sum + i.total, 0);
