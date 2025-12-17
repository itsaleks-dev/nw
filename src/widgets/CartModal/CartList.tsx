import { CartRowItem } from "./CartRow";
import type { CartItemDetailed } from "@/features/cart/model/cart.types";

import { CartList, CartEmptyState } from "./CartModal.styled";

type CartListViewProps = {
  items: CartItemDetailed[];
  increase: (item: CartItemDetailed["item"]) => void;
  decrease: (item: CartItemDetailed["item"]) => void;
  remove: (item: CartItemDetailed["item"]) => void;
};

export function CartListView({ items, increase, decrease, remove }: CartListViewProps) {
  if (items.length === 0) {
    return <CartEmptyState>Ваш кошик порожній.</CartEmptyState>;
  }

  return (
    <CartList>
      {items.map((row) => (
        <CartRowItem
          key={`${row.item.productId}-${row.item.volumeValue}`}
          data={row}
          increase={increase}
          decrease={decrease}
          remove={remove}
        />
      ))}
    </CartList>
  );
}
