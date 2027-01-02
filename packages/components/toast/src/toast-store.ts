import type {
  ToastFunction,
  ToastItem,
  ToastOptions,
  ToastPromiseOptions,
  ToastType,
} from './toast.types';
import type { ReactNode } from 'react';

type Listener = () => void;

const listeners = new Set<Listener>();
const EMPTY_TOASTS: readonly ToastItem[] = [];
const INFINITE_DURATION = Number.POSITIVE_INFINITY;
const MAX_TOASTS = 50;

let toastsState: readonly ToastItem[] = EMPTY_TOASTS;
let idCounter = 1;

function emit(): void {
  for (const listener of listeners) {
    listener();
  }
}

export function subscribeToasts(listener: Listener): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function getToastsSnapshot(): readonly ToastItem[] {
  return toastsState;
}

export function getServerToastsSnapshot(): readonly ToastItem[] {
  return EMPTY_TOASTS;
}

function nextToastId(explicitId?: string | number): string | number {
  if (explicitId !== undefined) {
    return explicitId;
  }

  const id = idCounter;

  idCounter += 1;

  return id;
}

function hasToastId(id: string | number): boolean {
  return toastsState.some((item) => item.id === id);
}

function upsertToast(item: ToastItem): string | number {
  const existingIndex = toastsState.findIndex((t) => t.id === item.id);

  if (existingIndex === -1) {
    const next = [item, ...toastsState];

    toastsState = next.length > MAX_TOASTS ? next.slice(0, MAX_TOASTS) : next;
  } else {
    const next = [...toastsState];

    next[existingIndex] = { ...next[existingIndex], ...item };
    toastsState = next;
  }

  emit();

  return item.id;
}

export function removeToastById(id: string | number, reason: 'dismiss' | 'auto'): void {
  let target: ToastItem | undefined;
  const next: ToastItem[] = [];

  for (const item of toastsState) {
    if (item.id === id) {
      target = item;
    } else {
      next.push(item);
    }
  }

  if (!target) {
    return;
  }

  toastsState = next.length === 0 ? EMPTY_TOASTS : next;
  emit();

  if (reason === 'auto') {
    target.onAutoClose?.(target);
  } else {
    target.onDismiss?.(target);
  }
}

function createTypedToast(
  type: ToastType,
  message: ReactNode,
  options?: ToastOptions,
): string | number {
  const id = nextToastId(options?.id);
  const resolvedDuration =
    options?.duration ?? (type === 'loading' ? INFINITE_DURATION : undefined);

  return upsertToast({
    ...options,
    id,
    type,
    title: message,
    duration: resolvedDuration,
    createdAt: Date.now(),
  });
}

function dismissToast(id?: string | number): string | number | undefined {
  if (id === undefined) {
    if (toastsState.length === 0) {
      return;
    }

    const snapshot = toastsState;

    toastsState = EMPTY_TOASTS;
    emit();

    for (const item of snapshot) {
      item.onDismiss?.(item);
    }

    return;
  }

  removeToastById(id, 'dismiss');

  return id;
}

function promiseToast<T>(
  promiseInput: Promise<T> | (() => Promise<T>),
  options: ToastPromiseOptions<T>,
): Promise<T> {
  const id = createTypedToast('loading', options.loading, { duration: INFINITE_DURATION });
  const promise = typeof promiseInput === 'function' ? promiseInput() : promiseInput;

  const run = async (): Promise<void> => {
    try {
      const data = await promise;

      if (!hasToastId(id)) {
        return;
      }

      const title = typeof options.success === 'function' ? options.success(data) : options.success;
      const description =
        typeof options.description === 'function' ? options.description(data) : options.description;

      createTypedToast('success', title, { id, description });
    } catch (error: unknown) {
      if (!hasToastId(id)) {
        return;
      }

      const title = typeof options.error === 'function' ? options.error(error) : options.error;
      const description =
        typeof options.description === 'function' ? undefined : options.description;

      createTypedToast('error', title, { id, description });
    } finally {
      const onFinally = options.finally;

      onFinally?.();
    }
  };

  void run();

  return promise;
}

const baseToast = (message: ReactNode, options?: ToastOptions): string | number =>
  createTypedToast('default', message, options);

export const toast: ToastFunction = Object.assign(baseToast, {
  success: (message: ReactNode, options?: ToastOptions) =>
    createTypedToast('success', message, options),
  info: (message: ReactNode, options?: ToastOptions) => createTypedToast('info', message, options),
  warning: (message: ReactNode, options?: ToastOptions) =>
    createTypedToast('warning', message, options),
  error: (message: ReactNode, options?: ToastOptions) =>
    createTypedToast('error', message, options),
  loading: (message: ReactNode, options?: ToastOptions) =>
    createTypedToast('loading', message, options),
  promise: promiseToast,
  custom: (jsx: (id: string | number) => ReactNode, options?: ToastOptions) => {
    const id = nextToastId(options?.id);

    return upsertToast({
      ...options,
      id,
      type: 'default',
      jsx: jsx(id),
      duration: options?.duration,
      createdAt: Date.now(),
    });
  },
  dismiss: dismissToast,
});

export function resetToastStore(): void {
  toastsState = EMPTY_TOASTS;
  idCounter = 1;
  emit();
}
