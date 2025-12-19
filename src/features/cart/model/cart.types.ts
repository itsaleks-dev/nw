import type { CartItem } from "../domain";
import { ProductPreview, ProductVolumeOption } from "@/entities/products/model";

export type CartItemDetailed = {
  item: CartItem;
  product?: ProductPreview;
  volume?: ProductVolumeOption;
  unitPrice: number;
  totalPrice: number;
};
