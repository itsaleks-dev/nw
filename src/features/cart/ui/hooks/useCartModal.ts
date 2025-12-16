import { useEffect } from "react";

import { useAppDispatch } from "@/app/store/hooks";

import { closeCart } from "@/features/cart/model";

export function useCartModal(open: boolean) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!open) return;

    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") dispatch(closeCart());
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, dispatch]);

  const close = () => dispatch(closeCart());

  return { close };
}
