import type { Category } from "./types";

export function ensureUniqueSlug(slug: string, list: Category[], excludeId?: string): void {
  const exists = list.some((c) => c.slug === slug && c.id !== excludeId);

  if (exists) {
    throw new Error("Slug вже використовується");
  }
}
