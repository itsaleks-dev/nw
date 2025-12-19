import { useEffect } from "react";

import { useAppDispatch } from "@/app/store";

import { closeBurger } from "@/features/burger/model";

export function useBurgerMenu(open: boolean) {
  const dispatch = useAppDispatch();
  const close = () => dispatch(closeBurger());

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return { close };
}
