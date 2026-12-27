import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

/** Width preset scale for Modal dialogs. */
export type ModalSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';

/** Vertical positioning of the modal dialog inside the viewport. */
export type ModalPlacement = 'center' | 'top' | 'bottom' | 'bottom-sheet';

/** Responsive placement behavior on mobile viewports. */
export type ModalMobilePlacement = 'auto' | 'bottom';

/** Named breakpoint presets for `mobileBreakpoint`. */
export type ModalBreakpoint = 'sm' | 'md' | 'lg' | 'xl';

/** Breakpoint (named preset or pixel width) below which `mobilePlacement="bottom"` activates. */
export type ModalMobileBreakpoint = ModalBreakpoint | number;

/** Backdrop appearance behind the modal dialog. */
export type ModalBackdropVariant = 'opaque' | 'blur' | 'transparent';

/** Scroll container mode for tall modal content. */
export type ModalScrollBehavior = 'inside' | 'outside';

/** ARIA role for modal dialogs (`alertdialog` for destructive confirmations). */
export type ModalRole = 'dialog' | 'alertdialog';

/** Horizontal alignment of `ModalFooter` actions. */
export type ModalFooterJustify = 'start' | 'center' | 'end' | 'between';

/** Slot class name overrides for Modal. */
export interface ModalClassNames {
  readonly overlay?: string;
  readonly dialog?: string;
  readonly header?: string;
  readonly title?: string;
  readonly description?: string;
  readonly body?: string;
  readonly footer?: string;
  readonly closeButton?: string;
  readonly handle?: string;
}

/** Additional props forwarded to internal Modal shorthand slots. */
export interface ModalSlotProps {
  readonly overlay?: HTMLAttributes<HTMLDivElement>;
  readonly dialog?: HTMLAttributes<HTMLDivElement>;
  readonly header?: ModalHeaderProps;
  readonly title?: ModalTitleProps;
  readonly description?: ModalDescriptionProps;
  readonly body?: ModalBodyProps;
  readonly footer?: ModalFooterProps;
  readonly closeButton?: ModalCloseButtonProps;
  readonly handle?: HTMLAttributes<HTMLDivElement>;
}

/** Props for the root Modal component (supports both Compound and Shorthand APIs). */
export interface ModalProps {
  /** Controlled open state. */
  readonly isOpen?: boolean;
  /** Uncontrolled initial open state. @default false */
  readonly defaultOpen?: boolean;
  /** Fired when open state changes. */
  readonly onOpenChange?: (isOpen: boolean) => void;
  /** Modal width preset. @default 'md' */
  readonly size?: ModalSize;
  /** Vertical positioning inside the viewport. @default 'center' */
  readonly placement?: ModalPlacement;
  /** Responsive placement below `mobileBreakpoint`. @default 'auto' */
  readonly mobilePlacement?: ModalMobilePlacement;
  /** Viewport width breakpoint (preset `'sm' | 'md' | 'lg' | 'xl'` or px number) below which `mobilePlacement="bottom"` activates. @default 640 */
  readonly mobileBreakpoint?: ModalMobileBreakpoint;
  /** Renders a top grab-handle indicator (`data-slot="modal-handle"`). @default false */
  readonly showHandle?: boolean;
  /** Enables dragging the bottom-sheet handle to resize height or dismiss. @default true */
  readonly isSheetDraggable?: boolean;
  /** Height in pixels below which releasing a dragged bottom sheet auto-closes it. @default 100 */
  readonly dismissHeightThreshold?: number;
  /** Backdrop style. @default 'opaque' */
  readonly backdrop?: ModalBackdropVariant;
  /** Scroll container mode. @default 'inside' */
  readonly scrollBehavior?: ModalScrollBehavior;
  /** ARIA role (`'alertdialog'` for destructive confirmations). @default 'dialog' */
  readonly role?: ModalRole;
  /** Closes when clicking the backdrop outside the dialog. @default true */
  readonly isDismissable?: boolean;
  /** Prevents Escape key from closing the modal. @default false */
  readonly isKeyboardDismissDisabled?: boolean;
  /** Hides the top-right close button. @default false */
  readonly hideCloseButton?: boolean;
  /** Shorthand modal title rendered inside `ModalHeader > ModalTitle`. */
  readonly title?: ReactNode;
  /** Shorthand description rendered inside `ModalHeader > ModalDescription`. */
  readonly description?: ReactNode;
  /** Shorthand footer actions rendered inside `ModalFooter`. */
  readonly footer?: ReactNode;
  /** Adds bottom divider to shorthand header. @default false */
  readonly hasHeaderDivider?: boolean;
  /** Adds top divider to shorthand footer. @default false */
  readonly hasFooterDivider?: boolean;
  /** Horizontal alignment for shorthand footer actions. @default 'end' */
  readonly footerJustify?: ModalFooterJustify;
  /** Slot class name overrides. */
  readonly classNames?: ModalClassNames;
  /** Additional props forwarded to internal slots (`overlay`, `dialog`, `header`, `title`, `description`, `body`, `footer`, `closeButton`, `handle`). */
  readonly slotProps?: ModalSlotProps;
  /** Custom class names merged onto the dialog surface. */
  readonly className?: string;
  /** Inline style overrides for the dialog surface. */
  readonly style?: CSSProperties;
  /** Modal body (shorthand) or compound sub-components. */
  readonly children?: ReactNode;
}

/** Props for ModalHeader. */
export interface ModalHeaderProps extends HTMLAttributes<HTMLDivElement> {
  /** Renders a bottom border divider. @default false */
  readonly hasDivider?: boolean;
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for ModalTitle. */
export interface ModalTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for ModalDescription. */
export interface ModalDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for ModalBody. */
export interface ModalBodyProps extends HTMLAttributes<HTMLDivElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for ModalFooter. */
export interface ModalFooterProps extends HTMLAttributes<HTMLDivElement> {
  /** Renders a top border divider. @default false */
  readonly hasDivider?: boolean;
  /** Horizontal alignment of footer actions. @default 'end' */
  readonly justify?: ModalFooterJustify;
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for ModalCloseButton. */
export interface ModalCloseButtonProps extends HTMLAttributes<HTMLButtonElement> {
  /** Accessible button label. @default 'Close' */
  readonly 'aria-label'?: string;
  readonly className?: string;
  readonly children?: ReactNode;
}
