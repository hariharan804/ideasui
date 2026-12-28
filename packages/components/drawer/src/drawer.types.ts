import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

/** Logical viewport edge where the drawer slides in. */
export type DrawerPlacement = 'start' | 'end' | 'top' | 'bottom';

/** Width (for start/end) or height (for top/bottom) preset. */
export type DrawerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

/** Visual layout style of the drawer panel. */
export type DrawerVariant = 'default' | 'floating' | 'glass' | 'flat';

/** Backdrop overlay treatment. */
export type DrawerBackdrop = 'opaque' | 'blur' | 'transparent';

/** Slot class name overrides for Drawer sub-elements. */
export interface DrawerClassNames {
  readonly overlay?: string;
  readonly content?: string;
  readonly dialog?: string;
  readonly header?: string;
  readonly title?: string;
  readonly description?: string;
  readonly body?: string;
  readonly footer?: string;
  readonly closeButton?: string;
}

/** Additional props forwarded to internal Drawer slots. */
export interface DrawerSlotProps {
  readonly overlay?: HTMLAttributes<HTMLDivElement>;
  readonly content?: HTMLAttributes<HTMLDivElement>;
  readonly dialog?: Omit<HTMLAttributes<HTMLDivElement>, 'role'> & {
    readonly role?: 'dialog' | 'alertdialog';
  };
  readonly header?: HTMLAttributes<HTMLDivElement>;
  readonly title?: HTMLAttributes<HTMLHeadingElement>;
  readonly description?: HTMLAttributes<HTMLParagraphElement>;
  readonly body?: HTMLAttributes<HTMLDivElement>;
  readonly footer?: HTMLAttributes<HTMLDivElement>;
  readonly closeButton?: ButtonHTMLAttributes<HTMLButtonElement>;
}

/** Props for the root `Drawer` component. */
export interface DrawerProps {
  /** Edge placement (logical `start`/`end` mirrors automatically in RTL). @default 'end' */
  readonly placement?: DrawerPlacement;
  /** Visual panel style (`floating` adds an all-side transparent gap with rounded corners). @default 'default' */
  readonly variant?: DrawerVariant;
  /** Panel size preset. @default 'md' */
  readonly size?: DrawerSize;
  /** Backdrop visual treatment. @default 'blur' */
  readonly backdrop?: DrawerBackdrop;
  /** Controlled open state. */
  readonly isOpen?: boolean;
  /** Initial uncontrolled open state. @default false */
  readonly defaultOpen?: boolean;
  /** Called whenever open state changes. */
  readonly onOpenChange?: (isOpen: boolean) => void;
  /** Allows closing by clicking the backdrop overlay. @default true */
  readonly isDismissable?: boolean;
  /** Disables closing with the Escape key. @default false */
  readonly isKeyboardDismissDisabled?: boolean;
  /** Renders the default close button inside `DrawerHeader`. @default true */
  readonly showCloseButton?: boolean;
  /** Slot class name overrides. */
  readonly classNames?: DrawerClassNames;
  /** Additional HTML attributes forwarded to internal Drawer slots. */
  readonly slotProps?: DrawerSlotProps;
  /** Drawer children (`Drawer.Trigger` + `Drawer.Content`). */
  readonly children: ReactNode;
}

/** Props for `DrawerTrigger`. */
export interface DrawerTriggerProps {
  readonly children: ReactNode;
}

/** Props for `DrawerContent`. */
export interface DrawerContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Accessible label fallback if no `DrawerTitle` is rendered. */
  readonly 'aria-label'?: string;
  readonly children?: ReactNode;
}

/** Props for `DrawerHeader`. */
export type DrawerHeaderProps = HTMLAttributes<HTMLDivElement>;

/** Props for `DrawerTitle`. */
export type DrawerTitleProps = HTMLAttributes<HTMLHeadingElement>;

/** Props for `DrawerDescription`. */
export type DrawerDescriptionProps = HTMLAttributes<HTMLParagraphElement>;

/** Props for `DrawerBody`. */
export type DrawerBodyProps = HTMLAttributes<HTMLDivElement>;

/** Props for `DrawerFooter`. */
export type DrawerFooterProps = HTMLAttributes<HTMLDivElement>;

/** Props for `DrawerCloseButton`. */
export interface DrawerCloseButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible label announced by screen readers. @default 'Close drawer' */
  readonly 'aria-label'?: string;
}
