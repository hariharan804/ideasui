import type { CSSProperties, HTMLAttributes, MouseEvent, ReactNode } from 'react';

/** Semantic toast notification variant. */
export type ToastType = 'default' | 'success' | 'info' | 'warning' | 'error' | 'loading';

/** Viewport position for the toaster stack. */
export type ToastPosition =
  'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';

/** Text/layout direction override. */
export type ToastDir = 'ltr' | 'rtl' | 'auto';

/** Declarative action or cancel button definition. */
export interface ToastAction {
  /** Visible button label. */
  readonly label: ReactNode;
  /** Click handler invoked when button is pressed. */
  readonly onClick: (event: MouseEvent<HTMLButtonElement>) => void;
}

/** Slot class name overrides for toast elements. */
export interface ToastClassNames {
  readonly toaster?: string;
  readonly list?: string;
  readonly toast?: string;
  readonly icon?: string;
  readonly content?: string;
  readonly title?: string;
  readonly description?: string;
  readonly actions?: string;
  readonly action?: string;
  readonly cancel?: string;
  readonly closeButton?: string;
}

/** Custom default icons per toast type. */
export interface ToastIcons {
  readonly success?: ReactNode;
  readonly info?: ReactNode;
  readonly warning?: ReactNode;
  readonly error?: ReactNode;
  readonly loading?: ReactNode;
  readonly close?: ReactNode;
}

/** Internal normalized toast record stored in `toast-store.ts`. */
export interface ToastItem extends ToastOptions {
  readonly id: string | number;
  readonly type: ToastType;
  readonly title?: ReactNode;
  readonly jsx?: ReactNode;
  readonly createdAt: number;
}

/** Per-toast configuration options passed as second argument to `toast(...)`. */
export interface ToastOptions {
  /** Toast identifier (used for updating or dismissing a specific toast). */
  readonly id?: string | number;
  /** Secondary descriptive content below the title. */
  readonly description?: ReactNode;
  /** Displays a close button on the toast. @default false */
  readonly closeButton?: boolean;
  /** Inverts foreground/background contrast tokens. @default false */
  readonly invert?: boolean;
  /** Auto-dismiss timeout in milliseconds (`Infinity` disables). @default 4000 */
  readonly duration?: number;
  /** Viewport position override for this toast. @default 'bottom-right' */
  readonly position?: ToastPosition;
  /** Whether the user can dismiss via swipe or close button. @default true */
  readonly dismissible?: boolean;
  /** Custom leading icon overriding the type default. */
  readonly icon?: ReactNode;
  /** Primary action button config or custom ReactNode. */
  readonly action?: ToastAction | ReactNode;
  /** Secondary cancel button config or custom ReactNode. */
  readonly cancel?: ToastAction | ReactNode;
  /** Inline styles applied to the action button. @default {} */
  readonly actionButtonStyle?: CSSProperties;
  /** Inline styles applied to the cancel button. @default {} */
  readonly cancelButtonStyle?: CSSProperties;
  /** Optional `data-testid` attribute forwarded to the toast element. */
  readonly testId?: string;
  /** Targets a specific `<Toaster id="..." />` instance. */
  readonly toasterId?: string;
  /** Fired when dismissed manually by close button, swipe, or `toast.dismiss()`. */
  readonly onDismiss?: (toast: ToastItem) => void;
  /** Fired when dismissed automatically after `duration` elapses. */
  readonly onAutoClose?: (toast: ToastItem) => void;
  /** Slot class name overrides. */
  readonly classNames?: ToastClassNames;
  /** Additional HTML attributes forwarded to Toaster slots (`toaster`, `list`). */
  readonly slotProps?: ToasterSlotProps;
}

/** Options accepted by `toast.promise(promise, data)`. */
export interface ToastPromiseOptions<T> {
  readonly loading: ReactNode;
  readonly success: ReactNode | ((data: T) => ReactNode);
  readonly error: ReactNode | ((error: unknown) => ReactNode);
  readonly description?: ReactNode | ((data: T) => ReactNode);
  readonly finally?: () => void;
}

/** Additional HTML attributes forwarded to root Toaster slots. */
export interface ToasterSlotProps {
  readonly toaster?: HTMLAttributes<HTMLElement>;
  readonly list?: HTMLAttributes<HTMLOListElement>;
}

/** Props for the root `<Toaster />` container component. */
export interface ToasterProps {
  /** Optional instance id to pair with `toasterId` in `toast()`. */
  readonly id?: string;
  /** Default stack position on screen. @default 'bottom-right' */
  readonly position?: ToastPosition;
  /** Always expand stacked toasts instead of collapsing. @default false */
  readonly expand?: boolean;
  /** Maximum number of visible stacked toasts. @default 3 */
  readonly visibleToasts?: number;
  /** Uses semantic OKLCH colored backgrounds for status toasts. @default false */
  readonly richColors?: boolean;
  /** Shows a close button on all toasts by default. @default false */
  readonly closeButton?: boolean;
  /** Inverts toast foreground/background polarity by default. @default false */
  readonly invert?: boolean;
  /** Default auto-dismiss duration in milliseconds. @default 4000 */
  readonly duration?: number;
  /** Vertical gap (in px) between expanded toasts. @default 12 */
  readonly gap?: number;
  /** Distance from viewport edges (px or CSS length). @default '24px' */
  readonly offset?: string | number;
  /** Writing direction override. @default 'auto' */
  readonly dir?: ToastDir;
  /** Accessible region label for screen readers. @default 'Notifications' */
  readonly containerAriaLabel?: string;
  /** Default options merged into every toast rendered by this toaster. */
  readonly toastOptions?: Partial<ToastOptions>;
  /** Custom default status icons. */
  readonly icons?: ToastIcons;
  /** Slot class name overrides. */
  readonly classNames?: ToastClassNames;
  /** Additional HTML attributes forwarded to Toaster slots (`toaster`, `list`). */
  readonly slotProps?: ToasterSlotProps;
}

/** Callable imperative `toast` controller with typed helpers. */
export interface ToastFunction {
  (message: ReactNode, options?: ToastOptions): string | number;
  success: (message: ReactNode, options?: ToastOptions) => string | number;
  info: (message: ReactNode, options?: ToastOptions) => string | number;
  warning: (message: ReactNode, options?: ToastOptions) => string | number;
  error: (message: ReactNode, options?: ToastOptions) => string | number;
  loading: (message: ReactNode, options?: ToastOptions) => string | number;
  promise: <T>(
    promise: Promise<T> | (() => Promise<T>),
    options: ToastPromiseOptions<T>,
  ) => Promise<T>;
  custom: (jsx: (id: string | number) => ReactNode, options?: ToastOptions) => string | number;
  dismiss: (id?: string | number) => string | number | undefined;
}
