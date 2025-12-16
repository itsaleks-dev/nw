export type {
  Product,
  ProductPreview,
  ProductGallery,
  ProductReviewStats,
  ProductSEO,
} from "./model/types";

export type { ProductVolumeOption } from "./model/volume.types";
export type { RecentlyViewedItem } from "./model/recently-viewed.types";
export { ProductVolume } from "./model/volume.types";

export { generateVolumeLabel } from "./lib/volume";
