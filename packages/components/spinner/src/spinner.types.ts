import type { HTMLAttributes, ReactNode } from 'react';

/** Diameter and stroke size preset for Spinner. */
export type SpinnerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/** Visual animation style variant for Spinner. */
export type SpinnerVariant =
  | 'circular'
  | 'ring'
  | 'dual-ring'
  | 'dashed'
  | 'gradient'
  | 'orbit'
  | 'pulse'
  | 'fade'
  | 'clock'
  | 'hourglass'
  | 'heartbeat'
  | 'cradle'
  | 'bar'
  | 'climbing-box'
  | 'hash'
  | 'dots'
  | 'bounce'
  | 'bars'
  | 'wave'
  | 'grid'
  | 'square'
  | 'sparkle'
  | 'aurora'
  | 'neural'
  | 'typing'
  | 'dash-arc'
  | 'chase-dots'
  | 'text-circle'
  | 'loading-text'
  | 'shimmer-text'
  | 'comet'
  | 'infinity'
  | 'triad-orbit'
  | 'sound-wave'
  | 'accordion-wave'
  | 'swirl'
  | 'diamond-pixel'
  | 'material'
  | 'download'
  | 'cloud'
  | 'logo-ring'
  | 'logo';

/** Stroke thickness preset for SVG, gradient, dual-ring, and pulse indicators. */
export type SpinnerThickness = 'thin' | 'normal' | 'thick';

/** Semantic color token preset for Spinner. */
export type SpinnerColor =
  | 'current'
  | 'default'
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

/** Animation speed preset for Spinner. */
export type SpinnerSpeed = 'slow' | 'normal' | 'fast';

/** Display layout variant for Spinner (`inline`, `full` parent container, or `overlay` full window). */
export type SpinnerVisualVariant = 'inline' | 'full' | 'overlay';

/** Backdrop appearance used when `visualVariant` is `'full'` or `'overlay'` (aligned with Modal). */
export type SpinnerBackdrop = 'blur' | 'solid' | 'opaque' | 'transparent';

/** Position of the optional visible label relative to the indicator. */
export type SpinnerLabelPlacement = 'bottom' | 'top' | 'start' | 'end';

/** Slot class name overrides for Spinner. */
export interface SpinnerClassNames {
  readonly base?: string;
  readonly indicator?: string;
  readonly text?: string;
  readonly label?: string;
  readonly description?: string;
  readonly overlay?: string;
  readonly wrapper?: string;
}

/** Additional props forwarded to internal Spinner slots. */
export interface SpinnerSlotProps {
  readonly indicator?: HTMLAttributes<HTMLSpanElement>;
  readonly text?: HTMLAttributes<HTMLSpanElement>;
  readonly label?: HTMLAttributes<HTMLSpanElement>;
  readonly description?: HTMLAttributes<HTMLSpanElement>;
  readonly overlay?: HTMLAttributes<HTMLDivElement>;
  readonly wrapper?: HTMLAttributes<HTMLDivElement>;
}

/** Props for the Spinner loading indicator component. */
export interface SpinnerProps extends HTMLAttributes<HTMLDivElement> {
  /** Visual spinner animation style. @default 'circular' */
  readonly variant?: SpinnerVariant;
  /** Diameter and stroke size preset. @default 'md' */
  readonly size?: SpinnerSize;
  /** Stroke thickness preset for arc/ring/pulse variants. @default 'normal' */
  readonly thickness?: SpinnerThickness;
  /** Semantic color token. @default 'primary' */
  readonly color?: SpinnerColor;
  /** Animation speed preset or custom duration in milliseconds. @default 'normal' */
  readonly speed?: SpinnerSpeed | number;
  /** Optional visible label text. */
  readonly label?: ReactNode;
  /** Optional company logo or brand mark rendered inside the spinner (e.g. for `logo`, `ring`, `text-circle`). */
  readonly logo?: ReactNode;
  /** Custom circular text used by `variant="text-circle"`. @default 'LOADING • LOADING • ' */
  readonly circleText?: string;
  /** Optional secondary helper text rendered below `label`. */
  readonly description?: ReactNode;
  /** Position of the visible label relative to the indicator. @default 'bottom' */
  readonly labelPlacement?: SpinnerLabelPlacement;
  /** Controls whether the spinner is active. When `false`, hides the spinner (or shows unwrapped `children`). @default true */
  readonly isSpinning?: boolean;
  /** Anti-flicker delay in milliseconds before displaying the spinner. @default 0 */
  readonly delay?: number;
  /** Display layout variant: `inline` (default), `full` (fills parent container), or `overlay` (covers entire window). @default 'inline' */
  readonly visualVariant?: SpinnerVisualVariant;
  /** Backdrop style when `visualVariant` is `'full'` or `'overlay'` (`blur`, `solid`, `opaque`, or `transparent`). @default 'blur' */
  readonly backdrop?: SpinnerBackdrop;
  /** Render the spinner inside an absolute backdrop overlay covering its relative parent. @default false */
  readonly overlay?: boolean;
  /** Render the spinner inside a fixed full-viewport loading overlay. @default false */
  readonly fullScreen?: boolean;
  /** Apply a subtle backdrop blur when `overlay` or `fullScreen` is enabled. @default true */
  readonly backdropBlur?: boolean;
  /** Optional wrapped content dimmed behind the spinner overlay while `isSpinning` is true. */
  readonly children?: ReactNode;
  /** Accessible label used when no visible `label` is rendered. @default 'Loading' */
  readonly 'aria-label'?: string;
  /** Slot class name overrides. */
  readonly classNames?: SpinnerClassNames;
  /** Additional props forwarded to internal slots (`indicator`, `text`, `label`, `description`, `overlay`, `wrapper`). */
  readonly slotProps?: SpinnerSlotProps;
}
