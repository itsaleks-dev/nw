import { MouseEvent, useCallback } from "react";
import { useNavigate } from "react-router-dom";

import { useAppSelector } from "@/app/store/hooks";

import { selectIsCartOpen } from "@/features/cart/model";
import {
  selectCartItemsDetailed,
  selectCartCount,
  selectCartTotal,
} from "@/features/cart/model/cart.selectors";

import { useCartModal } from "./hooks/useCartModal";
import { useCartActions } from "./hooks/useCartActions";

import { CartHeader } from "./CartHeader";
import { CartListView } from "./CartList";
import { CartFooter } from "./CartFooter";

import { CartOverlay, CartPanel, CartBody } from "./CartModal.styled";

export function CartModal() {
  const isOpen = useAppSelector(selectIsCartOpen);
  const items = useAppSelector(selectCartItemsDetailed);
  const totalQty = useAppSelector(selectCartCount);
  const totalPrice = useAppSelector(selectCartTotal);

  const navigate = useNavigate();

  const { close } = useCartModal(isOpen);
  const { increase, decrease, remove, clear } = useCartActions();

  const handleCheckout = useCallback(() => {
    close();
    navigate("/checkout");
  }, [close, navigate]);

  const stopPropagation = useCallback((e: MouseEvent<HTMLDivElement>) => e.stopPropagation(), []);

  if (!isOpen) return null;

  return (
    <>
      <CartOverlay onClick={close} />

      <CartPanel onClick={stopPropagation}>
        <CartHeader totalQty={totalQty} onClose={close} />

        <CartBody>
          <CartListView items={items} increase={increase} decrease={decrease} remove={remove} />
        </CartBody>

        {items.length > 0 && (
          <CartFooter totalPrice={totalPrice} onClearCart={clear} onCheckout={handleCheckout} />
        )}
      </CartPanel>
    </>
  );
}
