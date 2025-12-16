// ===== Types =====
export type {
  Product,
  ProductPreview,
  ProductGallery,
  ProductReviewStats,
  ProductSEO,
} from "./model/types";

export type { ProductVolumeOption } from "./model/volume.types";

// ===== Enums / constants =====
export { ProductVolume } from "./model/volume.types";

// ===== Domain logic =====
export { enrichProductWithAutoTags } from "./model/enrichProduct";

// ===== Keywords (domain knowledge) =====
export { CONDITION_KEYWORDS, NEEDS_KEYWORDS } from "./model/keywords";

// ===== Utils =====
export { generateVolumeLabel } from "./lib/volume";
