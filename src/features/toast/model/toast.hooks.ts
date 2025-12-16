import { useMemo } from "react";
import { showToast } from "./toast.bus";
import type { ToastType } from "./types";

export function useToast() {
  return useMemo(
    () => ({
      show: (type: ToastType, message: string, duration?: number) =>
        showToast(type, message, duration),

      success: (msg: string, d?: number) => showToast("success", msg, d),
      error: (msg: string, d?: number) => showToast("error", msg, d),
      info: (msg: string, d?: number) => showToast("info", msg, d),
      warning: (msg: string, d?: number) => showToast("warning", msg, d),
    }),
    []
  );
}
