import { useCallback } from "react";

import { useAppDispatch, useAppSelector } from "@/app/store/hooks";

import { selectIsAuthenticated, selectWishlist } from "@/features/auth/model/auth.selectors";
import { toggleWishlist } from "@/features/auth/model/auth.slice";
import { openLogin } from "@/features/auth/model/authUI.slice";

export function useWishlist() {
  const dispatch = useAppDispatch();

  const isAuth = useAppSelector(selectIsAuthenticated);
  const wishlist = useAppSelector(selectWishlist);

  const toggle = useCallback(
    (productId: string) => {
      if (!isAuth) {
        dispatch(openLogin());
        return;
      }

      dispatch(toggleWishlist(productId));
    },
    [dispatch, isAuth]
  );

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  return {
    wishlist,
    toggle,
    isInWishlist,
  };
}
