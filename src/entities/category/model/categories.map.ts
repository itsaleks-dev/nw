import type { Category } from "./types";

export function createCategoryMaps(categories: Category[]) {
  const byId: Record<string, Category> = {};
  const bySlug: Record<string, Category> = {};

  for (const category of categories) {
    byId[category.id] = category;
    bySlug[category.slug] = category;
  }

  return { byId, bySlug };
}

export function isRootCategory(category: Category): boolean {
  return category.parentId === null;
}

export function isLeafCategory(categoryId: string, categories: Category[]): boolean {
  return !categories.some((c) => c.parentId === categoryId);
}
