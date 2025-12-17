import { formatPrice } from "@/shared/lib";
import type { CartItemDetailed } from "@/features/cart/model/cart.types";

import {
  CartRow,
  CartRowImage,
  CartRowInfo,
  CartRowTitle,
  CartRowMeta,
  CartRowQty,
  CartRowPrice,
  QtyButton,
  RemoveButton,
} from "./CartModal.styled";

type CartRowItemProps = {
  data: CartItemDetailed;
  increase: (item: CartItemDetailed["item"]) => void;
  decrease: (item: CartItemDetailed["item"]) => void;
  remove: (item: CartItemDetailed["item"]) => void;
};

export function CartRowItem({ data, increase, decrease, remove }: CartRowItemProps) {
  const { item, product, volume, unitPrice, totalPrice } = data;
  const { name, image } = product!;

  return (
    <CartRow>
      <CartRowImage>{image && <img src={image} alt={name} />}</CartRowImage>

      <CartRowInfo>
        <CartRowTitle>{name}</CartRowTitle>

        <CartRowMeta>
          {volume
            ? `${volume.label ?? `${volume.value} мл`} • ${formatPrice(unitPrice)}`
            : formatPrice(unitPrice)}
        </CartRowMeta>
      </CartRowInfo>

      <CartRowQty>
        <QtyButton type="button" onClick={() => decrease(item)}>
          –
        </QtyButton>

        <span>{item.qty}</span>

        <QtyButton type="button" onClick={() => increase(item)}>
          +
        </QtyButton>
      </CartRowQty>

      <CartRowPrice>{formatPrice(totalPrice)}</CartRowPrice>

      <RemoveButton type="button" onClick={() => remove(item)}>
        Видалити
      </RemoveButton>
    </CartRow>
  );
}
