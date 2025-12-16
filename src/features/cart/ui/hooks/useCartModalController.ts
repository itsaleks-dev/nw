import { useNavigate } from "react-router-dom";

import { useAppSelector } from "@/app/store/hooks";

import { selectIsCartOpen } from "@/features/cart/model";
import {
  selectCartItemsDetailed,
  selectCartCount,
  selectCartTotal,
} from "@/features/cart/model/cart.selectors";

import { useCartModal } from "./useCartModal";
import { useCartActions } from "./useCartActions";

export function useCartModalController() {
  const open = useAppSelector(selectIsCartOpen);
  const items = useAppSelector(selectCartItemsDetailed);
  const totalQty = useAppSelector(selectCartCount);
  const totalPrice = useAppSelector(selectCartTotal);

  const navigate = useNavigate();

  const { close } = useCartModal(open);
  const actions = useCartActions();

  const checkout = () => {
    close();
    navigate("/checkout");
  };

  return {
    open,
    items,
    totalQty,
    totalPrice,
    close,
    checkout,
    ...actions,
  };
}
