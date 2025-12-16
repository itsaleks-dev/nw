import type { Category } from "./types";

const CATALOG_SLUGS = [
  "shampoo-cleansing",
  "conditioners",
  "masks-treatment",
  "leave-in-care",
  "oils",
  "heat-protection",
  "medical-line",
  "styling",
  "color-masks",
  "travel-size",
  "body-care",
  "for-men",
  "tools-accessories",
  "gifts",
] as const;

export function getCatalogCategories(categories: Category[]): Category[] {
  return categories
    .filter((c) => CATALOG_SLUGS.includes(c.slug as any))
    .sort((a, b) => a.order - b.order);
}
