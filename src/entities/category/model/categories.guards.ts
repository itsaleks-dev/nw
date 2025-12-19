import type { Category } from "./types";

export function isRootCategory(category: Category): boolean {
  return category.parentId === null;
}

export function isLeafCategory(categoryId: string, categories: Category[]): boolean {
  return !categories.some((c) => c.parentId === categoryId);
}
