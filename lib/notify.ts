import toast, { type ToastOptions, type Renderable } from "react-hot-toast";

/**
 * Centralized toast helper used across the admin panel and storefront so every
 * surface gives consistent, themed feedback. Thin wrapper over react-hot-toast
 * — existing `import toast from "react-hot-toast"` call-sites keep working, but
 * new code should prefer `notify` for the success / error / warning / info set.
 */
export const notify = {
  success: (message: string, opts?: ToastOptions) =>
    toast.success(message, opts),

  error: (message: string, opts?: ToastOptions) => toast.error(message, opts),

  warning: (message: string, opts?: ToastOptions) =>
    toast(message, {
      icon: "⚠️",
      style: { border: "1px solid rgba(201,168,76,0.4)" },
      ...opts,
    }),

  info: (message: string, opts?: ToastOptions) =>
    toast(message, { icon: "ℹ️", ...opts }),

  loading: (message: string, opts?: ToastOptions) =>
    toast.loading(message, opts),

  dismiss: (id?: string) => toast.dismiss(id),

  /** Wrap a promise to show loading → success / error in one call. */
  promise: <T>(
    promise: Promise<T>,
    messages: { loading: string; success: Renderable; error: Renderable },
    opts?: ToastOptions
  ) => toast.promise(promise, messages, opts),
};

export type Notify = typeof notify;
