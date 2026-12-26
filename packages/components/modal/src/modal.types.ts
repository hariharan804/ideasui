import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

/** Width preset scale for Modal dialogs. */
export type ModalSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';

/** Vertical positioning of the modal dialog inside the viewport. */
export type ModalPlacement = 'center' | 'top' | 'bottom';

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
