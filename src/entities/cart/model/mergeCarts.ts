import type { CartItem } from "./types";

function makeKey(item: CartItem): string {
  return `${item.productId}::${item.volumeValue}`;
}

export function mergeCarts(a: CartItem[], b: CartItem[]): CartItem[] {
  const map = new Map<string, CartItem>();

  for (const item of [...a, ...b]) {
    const key = makeKey(item);
    const existing = map.get(key);

    if (existing) {
      existing.qty += item.qty;
    } else {
      map.set(key, { ...item });
    }
  }

  return Array.from(map.values());
}
