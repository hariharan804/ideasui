import type { CSSProperties, ReactNode } from 'react';

/** Tooltip padding and text size preset. */
export type TooltipSize = 'sm' | 'md' | 'lg';

/** Semantic color preset for Tooltip surface. */
export type TooltipColor =
  'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';

/** Preferred placement relative to the trigger element. */
export type TooltipPlacement =
  'top' | 'top start' | 'top end' | 'bottom' | 'bottom start' | 'bottom end' | 'start' | 'end';

/** Interaction mode controlling how the tooltip opens. */
export type TooltipTriggerMode = 'hover' | 'focus';

/** Slot class name overrides for Tooltip. */
export interface TooltipClassNames {
  readonly content?: string;
  readonly arrow?: string;
}

/** Additional props forwarded to internal Tooltip slots. */
export interface TooltipSlotProps {
  readonly content?: TooltipContentProps;
  readonly arrow?: TooltipArrowProps;
}

/** Props for the root Tooltip component (supports both Shorthand and Compound APIs). */
export interface TooltipProps {
  /** Shorthand tooltip text or content. When provided, `children` acts as the trigger. */
  readonly content?: ReactNode;
  /** Controlled open state. */
  readonly isOpen?: boolean;
  /** Uncontrolled initial open state. @default false */
  readonly defaultOpen?: boolean;
  /** Fired when open state changes. */
  readonly onOpenChange?: (isOpen: boolean) => void;
  /** Preferred placement relative to the trigger. @default 'top' */
  readonly placement?: TooltipPlacement;
  /** Automatically flip placement when viewport space is insufficient. @default true */
  readonly shouldFlip?: boolean;
  /** Distance from trigger element in pixels. @default 6 */
  readonly offset?: number;
  /** Cross-axis offset in pixels. @default 0 */
  readonly crossOffset?: number;
  /** Displays the directional arrow indicator. @default true */
  readonly showArrow?: boolean;
  /** Tooltip padding and text size preset. @default 'md' */
  readonly size?: TooltipSize;
  /** Semantic surface color preset. @default 'default' */
  readonly color?: TooltipColor;
  /** Delay before opening on hover in milliseconds. @default 300 */
  readonly delay?: number;
  /** Delay before closing after hover leaves in milliseconds. @default 150 */
  readonly closeDelay?: number;
  /** Disables the tooltip while keeping the trigger interactive. @default false */
  readonly isDisabled?: boolean;
  /** Open trigger mode (`'focus'` suppresses hover opening). @default 'hover' */
  readonly trigger?: TooltipTriggerMode;
  /** Slot class name overrides. */
  readonly classNames?: TooltipClassNames;
  /** Additional props forwarded to internal slots (`content`, `arrow`). */
  readonly slotProps?: TooltipSlotProps;
  /** Custom class names merged onto the tooltip surface. */
  readonly className?: string;
  /** Inline style overrides for the tooltip surface. */
  readonly style?: CSSProperties;
  /** Trigger element (shorthand) or compound sub-components. */
  readonly children: ReactNode;
}

/** Props for TooltipTrigger. */
export interface TooltipTriggerProps {
  /** Focusable/hoverable trigger element. */
  readonly children: ReactNode;
}

/** Props for TooltipContent. */
export interface TooltipContentProps {
  /** Preferred placement relative to the trigger. */
  readonly placement?: TooltipPlacement;
  /** Automatically flip placement when viewport space is insufficient. */
  readonly shouldFlip?: boolean;
  /** Distance from trigger element in pixels. */
  readonly offset?: number;
  /** Cross-axis offset in pixels. */
  readonly crossOffset?: number;
  /** Tooltip padding and text size preset. */
  readonly size?: TooltipSize;
  /** Semantic surface color preset. */
  readonly color?: TooltipColor;
  /** Custom class names merged onto the tooltip surface. */
  readonly className?: string;
  /** Inline style overrides for the tooltip surface. */
  readonly style?: CSSProperties;
  /** Tooltip text, rich markup, and optional `Tooltip.Arrow`. */
  readonly children?: ReactNode;
}

/** Props for TooltipArrow. */
export interface TooltipArrowProps {
  /** Arrow size in pixels. @default 8 */
  readonly size?: number;
  /** Custom class names merged onto the arrow wrapper. */
  readonly className?: string;
  /** Inline style overrides for the arrow wrapper. */
  readonly style?: CSSProperties;
}
