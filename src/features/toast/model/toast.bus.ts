import type { Toast, ToastType, ToastPromiseMessages } from "./types";

type Listener = (toasts: Toast[]) => void;

let toasts: Toast[] = [];
const listeners = new Set<Listener>();

function createId() {
  return Math.random().toString(36).slice(2);
}

function notify() {
  listeners.forEach((l) => l(toasts));
}

function removeToast(id: string) {
  toasts = toasts.filter((t) => t.id !== id);
  notify();
}

function autoRemove(id: string, duration: number) {
  if (duration <= 0) return;
  setTimeout(() => removeToast(id), duration);
}

function replaceToast(id: string, patch: Pick<Toast, "type" | "message">) {
  toasts = toasts.map((t) => (t.id === id ? { ...t, ...patch } : t));
  notify();
}

export function showToast(type: ToastType, message: string, duration = 2200) {
  const toast: Toast = { id: createId(), type, message };
  toasts = [...toasts, toast];
  notify();
  autoRemove(toast.id, duration);
}

export function showPromiseToast<T>(
  promise: Promise<T>,
  messages: ToastPromiseMessages<T>,
  duration = 2200
) {
  const id = createId();

  toasts = [...toasts, { id, type: "info", message: messages.loading }];
  notify();

  promise
    .then((result) => {
      replaceToast(id, {
        type: "success",
        message:
          typeof messages.success === "function" ? messages.success(result) : messages.success,
      });
      autoRemove(id, duration);
    })
    .catch((error) => {
      replaceToast(id, {
        type: "error",
        message: typeof messages.error === "function" ? messages.error(error) : messages.error,
      });
      autoRemove(id, duration);
    });
}

export function subscribeToToasts(listener: Listener) {
  listeners.add(listener);
  listener(toasts);
  return () => listeners.delete(listener);
}
