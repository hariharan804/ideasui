import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

/** Semantic status tone for the alert. */
export type AlertStatus = 'default' | 'info' | 'success' | 'warning' | 'danger';

/** Visual surface treatment for the alert. */
export type AlertVariant = 'soft' | 'solid' | 'outline' | 'bordered' | 'subtle' | 'accent';

/** Spacing and typography density preset. */
export type AlertSize = 'sm' | 'md' | 'lg';

/** Corner radius preset matching IdeasUI theme tokens. */
export type AlertRadius = 'none' | 'sm' | 'md' | 'lg' | 'full';

/** ARIA live-region role override. */
export type AlertRole = 'alert' | 'status';

/** Slot class name overrides for Alert sub-elements. */
export interface AlertClassNames {
  readonly base?: string;
  readonly icon?: string;
  readonly content?: string;
  readonly title?: string;
  readonly description?: string;
  readonly action?: string;
  readonly closeButton?: string;
}

/** Optional extra props forwarded to individual Alert slots. */
export interface AlertSlotProps {
  readonly icon?: HTMLAttributes<HTMLSpanElement>;
  readonly content?: HTMLAttributes<HTMLDivElement>;
  readonly title?: HTMLAttributes<HTMLDivElement>;
  readonly description?: HTMLAttributes<HTMLDivElement>;
  readonly action?: HTMLAttributes<HTMLDivElement>;
  readonly closeButton?: ButtonHTMLAttributes<HTMLButtonElement>;
}

/** Props for the root `Alert` component. */
export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Semantic status/color tone. @default 'default' */
  readonly status?: AlertStatus;
  /** Visual framing variant. @default 'soft' */
  readonly variant?: AlertVariant;
  /** Density size preset. @default 'md' */
  readonly size?: AlertSize;
  /** Border radius preset. @default 'lg' */
  readonly radius?: AlertRadius;
  /** Shorthand title content rendered inside `AlertTitle`. */
  readonly title?: ReactNode;
  /** Shorthand description content rendered inside `AlertDescription`. */
  readonly description?: ReactNode;
  /** Custom leading icon replacing the default status icon. */
  readonly icon?: ReactNode;
  /** Hides the leading icon slot when true. @default false */
  readonly hideIcon?: boolean;
  /** Shorthand action node (e.g., button or link) rendered inside `AlertAction`. */
  readonly action?: ReactNode;
  /** Shows a dismiss button and enables closing in shorthand mode. @default false */
  readonly isDismissable?: boolean;
  /** Controlled visibility state. */
  readonly isVisible?: boolean;
  /** Initial uncontrolled visibility state. @default true */
  readonly defaultVisible?: boolean;
  /** Callback fired when the alert is dismissed. */
  readonly onClose?: () => void;
  /** Accessible label for the default dismiss button. @default 'Dismiss alert' */
  readonly closeLabel?: string;
  /** Override ARIA role. Defaults to `'alert'` for warning/danger, `'status'` otherwise. */
  readonly role?: AlertRole;
  /** Slot class name overrides. */
  readonly classNames?: AlertClassNames;
  /** Additional props forwarded to internal slots. */
  readonly slotProps?: AlertSlotProps;
}

/** Props for `AlertIcon`. */
export interface AlertIconProps extends HTMLAttributes<HTMLSpanElement> {
  /** Custom icon override; falls back to the context status icon. */
  readonly children?: ReactNode;
}

/** Props for `AlertContent`. */
export type AlertContentProps = HTMLAttributes<HTMLDivElement>;

/** Props for `AlertTitle`. */
export type AlertTitleProps = HTMLAttributes<HTMLDivElement>;

/** Props for `AlertDescription`. */
export type AlertDescriptionProps = HTMLAttributes<HTMLDivElement>;

/** Props for `AlertAction`. */
export type AlertActionProps = HTMLAttributes<HTMLDivElement>;

/** Props for `AlertCloseButton`. */
export interface AlertCloseButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible label announced by screen readers. @default 'Dismiss alert' */
  readonly 'aria-label'?: string;
}
