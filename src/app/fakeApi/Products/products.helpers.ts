import type { Product } from "@/entities/products/model";
import { enrichProductWithAutoTags } from "@/entities/products/model";

export function autoFillNeedsAndCondition(product: Product): Product {
  const mapped = enrichProductWithAutoTags(product);

  if (!product.needs || product.needs.length === 0) {
    product.needs = mapped.needs;
  }

  if (!product.condition || product.condition.length === 0) {
    product.condition = mapped.condition;
  }

  return product;
}
