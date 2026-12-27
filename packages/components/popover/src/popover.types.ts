import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

/** Popover width preset scale. */
export type PopoverSize = 'auto' | 'xs' | 'sm' | 'md' | 'lg';

/** Horizontal alignment of `PopoverFooter` actions. */
export type PopoverFooterJustify = 'start' | 'center' | 'end' | 'between';

/** Preferred placement relative to the trigger element. */
export type PopoverPlacement =
  'top' | 'top start' | 'top end' | 'bottom' | 'bottom start' | 'bottom end' | 'start' | 'end';

/** Slot class name overrides for Popover. */
export interface PopoverClassNames {
  readonly content?: string;
  readonly dialog?: string;
  readonly arrow?: string;
  readonly header?: string;
  readonly title?: string;
  readonly description?: string;
  readonly body?: string;
  readonly footer?: string;
  readonly closeButton?: string;
}

/** Additional props forwarded to internal Popover shorthand slots. */
export interface PopoverSlotProps {
  readonly content?: PopoverContentProps;
  readonly arrow?: PopoverArrowProps;
  readonly header?: PopoverHeaderProps;
  readonly title?: PopoverTitleProps;
  readonly description?: PopoverDescriptionProps;
  readonly body?: PopoverBodyProps;
  readonly footer?: PopoverFooterProps;
  readonly closeButton?: PopoverCloseButtonProps;
}

/** Props for the root Popover component (supports Compound and Shorthand APIs). */
export interface PopoverProps {
  /** Trigger element for shorthand API. */
  readonly trigger?: ReactNode;
  /** Controlled open state. */
  readonly isOpen?: boolean;
  /** Uncontrolled initial open state. @default false */
  readonly defaultOpen?: boolean;
  /** Fired when open state changes. */
  readonly onOpenChange?: (isOpen: boolean) => void;
  /** Preferred placement relative to the trigger. @default 'bottom' */
  readonly placement?: PopoverPlacement;
  /** Automatically flip placement when viewport space is insufficient. @default true */
  readonly shouldFlip?: boolean;
  /** Distance from trigger element in pixels. @default 8 */
  readonly offset?: number;
  /** Cross-axis offset in pixels. @default 0 */
  readonly crossOffset?: number;
  /** Displays the directional arrow indicator. @default false */
  readonly showArrow?: boolean;
  /** Popover width preset. @default 'sm' */
  readonly size?: PopoverSize;
  /** Closes when clicking outside the popover. @default true */
  readonly isDismissable?: boolean;
  /** Prevents Escape key from closing the popover. @default false */
  readonly isKeyboardDismissDisabled?: boolean;
  /** Prevents scroll-lock blink on page open. @default true */
  readonly isNonModal?: boolean;
  /** Shorthand title rendered inside `PopoverHeader > PopoverTitle`. */
  readonly title?: ReactNode;
  /** Shorthand description rendered inside `PopoverHeader > PopoverDescription`. */
  readonly description?: ReactNode;
  /** Shorthand footer actions rendered inside `PopoverFooter`. */
  readonly footer?: ReactNode;
  /** Adds bottom divider to shorthand header. @default false */
  readonly hasHeaderDivider?: boolean;
  /** Adds top divider to shorthand footer. @default false */
  readonly hasFooterDivider?: boolean;
  /** Horizontal alignment for shorthand footer actions. @default 'end' */
  readonly footerJustify?: PopoverFooterJustify;
  /** Hides the close button in shorthand mode. @default false */
  readonly hideCloseButton?: boolean;
  /** Slot class name overrides. */
  readonly classNames?: PopoverClassNames;
  /** Additional props forwarded to internal shorthand slots. */
  readonly slotProps?: PopoverSlotProps;
  /** Custom class names merged onto the popover surface. */
  readonly className?: string;
  /** Inline style overrides for the popover surface. */
  readonly style?: CSSProperties;
  /** Popover body (shorthand) or compound sub-components. */
  readonly children?: ReactNode;
}

/** Props for PopoverTrigger. */
export interface PopoverTriggerProps {
  /** Pressable trigger element (e.g. `Button`). */
  readonly children: ReactNode;
}

/** Props for PopoverContent. */
export interface PopoverContentProps {
  /** Accessible label when no `PopoverTitle` is rendered. */
  readonly 'aria-label'?: string;
  /** Preferred placement relative to the trigger. */
  readonly placement?: PopoverPlacement;
  /** Automatically flip placement when viewport space is insufficient. */
  readonly shouldFlip?: boolean;
  /** Distance from trigger element in pixels. */
  readonly offset?: number;
  /** Cross-axis offset in pixels. */
  readonly crossOffset?: number;
  /** Popover width preset override. */
  readonly size?: PopoverSize;
  /** Closes when clicking outside the popover. */
  readonly isDismissable?: boolean;
  /** Prevents Escape key from closing the popover. */
  readonly isKeyboardDismissDisabled?: boolean;
  /** Prevents scroll-lock blink on page open. */
  readonly isNonModal?: boolean;
  /** Custom class names merged onto the popover surface. */
  readonly className?: string;
  /** Inline style overrides for the popover surface. */
  readonly style?: CSSProperties;
  /** Popover content or sub-components. */
  readonly children?: ReactNode;
}

/** Props for PopoverArrow. */
export interface PopoverArrowProps {
  /** Arrow size in pixels. @default 8 */
  readonly size?: number;
  /** Custom class names merged onto the arrow wrapper. */
  readonly className?: string;
  /** Inline style overrides for the arrow wrapper. */
  readonly style?: CSSProperties;
}

/** Props for PopoverHeader. */
export interface PopoverHeaderProps extends HTMLAttributes<HTMLDivElement> {
  /** Renders a bottom border divider. @default false */
  readonly hasDivider?: boolean;
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for PopoverTitle. */
export interface PopoverTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for PopoverDescription. */
export interface PopoverDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for PopoverBody. */
export interface PopoverBodyProps extends HTMLAttributes<HTMLDivElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for PopoverFooter. */
export interface PopoverFooterProps extends HTMLAttributes<HTMLDivElement> {
  /** Renders a top border divider. @default false */
  readonly hasDivider?: boolean;
  /** Horizontal alignment of footer actions. @default 'end' */
  readonly justify?: PopoverFooterJustify;
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for PopoverCloseButton. */
export interface PopoverCloseButtonProps extends HTMLAttributes<HTMLButtonElement> {
  /** Accessible button label. @default 'Close' */
  readonly 'aria-label'?: string;
  readonly className?: string;
  readonly children?: ReactNode;
}
