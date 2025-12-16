import { useAppDispatch } from "@/app/store/hooks";

import { addToCart, removeFromCart, clearCart } from "@/features/cart/model";

import type { CartItem } from "@/entities/user";

export function useCartActions() {
  const dispatch = useAppDispatch();

  const increase = (item: CartItem) => dispatch(addToCart({ ...item, qty: 1 }));

  const decrease = (item: CartItem) =>
    item.qty === 1 ? dispatch(removeFromCart(item)) : dispatch(addToCart({ ...item, qty: -1 }));

  const remove = (item: CartItem) => dispatch(removeFromCart(item));
  const clear = () => dispatch(clearCart());

  return { increase, decrease, remove, clear };
}
