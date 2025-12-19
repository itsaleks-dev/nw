import type { ProductVolumeOption } from "@/entities/products/model";

export interface SearchVariationResult {
  id: string;
  productId: string;
  name: string;
  slug: string;
  image: string;
  volume: ProductVolumeOption;
}
