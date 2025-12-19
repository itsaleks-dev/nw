export { isRootCategory, isLeafCategory } from "./categories.guards";
export { buildCategoryTree } from "./categories.tree";
export { createCategoryMaps } from "./categories.map";
export { slugifyCategory, ensureUniqueCategorySlug } from "./ensureUniqueSlug";
export { getCatalogCategories } from "./getCatalogCategories";

export type { Category, CategoryNode } from "./types";
