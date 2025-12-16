export type ToastType = "success" | "error" | "info" | "warning";

export type Toast = {
  id: string;
  type: ToastType;
  message: string;
};

export type ToastPromiseMessages<T = unknown> = {
  loading: string;
  success: string | ((result: T) => string);
  error: string | ((error: unknown) => string);
};
