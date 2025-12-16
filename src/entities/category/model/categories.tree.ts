import type { Category } from "./types";

export interface CategoryNode extends Category {
  children: CategoryNode[];
}

export function buildCategoryTree(
  categories: Category[],
  parentId: string | null = null
): CategoryNode[] {
  return categories
    .filter((c) => c.parentId === parentId)
    .sort((a, b) => a.order - b.order)
    .map((category) => ({
      ...category,
      children: buildCategoryTree(categories, category.id),
    }));
}
