import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { Key, Selection } from 'react-aria-components';

/** Density preset for DropdownMenu items and labels. */
export type DropdownMenuSize = 'sm' | 'md' | 'lg';

/** Semantic color accent for individual DropdownMenu items. */
export type DropdownMenuItemColor = 'default' | 'primary' | 'success' | 'warning' | 'danger';

/** Selection behavior mode for DropdownMenu items. */
export type DropdownMenuSelectionMode = 'none' | 'single' | 'multiple';

/** Preferred popover placement relative to the trigger element. */
export type DropdownMenuPlacement =
  'bottom' | 'bottom start' | 'bottom end' | 'top' | 'top start' | 'top end' | 'start' | 'end';

/** Item configuration object used by the shorthand `items` prop. */
export interface DropdownMenuItemConfig {
  /** Unique item identifier. */
  readonly id: Key;
  /** Visible label text or element. */
  readonly label: ReactNode;
  /** Optional secondary helper description. */
  readonly description?: ReactNode;
  /** Leading icon, avatar, or element. */
  readonly startContent?: ReactNode;
  /** Trailing badge, icon, or metadata. */
  readonly endContent?: ReactNode;
  /** Trailing keyboard shortcut hint (e.g. `⌘K`). */
  readonly shortcut?: string;
  /** Semantic color accent. @default 'default' */
  readonly color?: DropdownMenuItemColor;
  /** Navigates as a link when provided. */
  readonly href?: string;
  /** Disables interaction for this item. @default false */
  readonly isDisabled?: boolean;
  /** Renders a separator directly below this item. @default false */
  readonly hasSeparatorAfter?: boolean;
  /** Optional nested submenu items. */
  readonly children?: readonly DropdownMenuItemConfig[];
}

/** Slot class name overrides for DropdownMenu. */
export interface DropdownMenuClassNames {
  readonly popover?: string;
  readonly menu?: string;
  readonly section?: string;
  readonly label?: string;
  readonly item?: string;
  readonly description?: string;
  readonly shortcut?: string;
  readonly separator?: string;
}

/** Additional props forwarded to internal DropdownMenu shorthand slots. */
export interface DropdownMenuSlotProps {
  readonly content?: DropdownMenuContentProps;
  readonly item?: DropdownMenuItemProps;
  readonly separator?: DropdownMenuSeparatorProps;
  readonly submenu?: Partial<DropdownMenuSubmenuProps>;
}

/** Props for the root DropdownMenu component (supports Compound and Shorthand APIs). */
export interface DropdownMenuProps {
  /** Controlled open state. */
  readonly isOpen?: boolean;
  /** Uncontrolled initial open state. @default false */
  readonly defaultOpen?: boolean;
  /** Fired when open state changes. */
  readonly onOpenChange?: (isOpen: boolean) => void;
  /** Trigger element for shorthand API. */
  readonly trigger?: ReactNode;
  /** Shorthand item definitions rendered inside `DropdownMenuContent`. */
  readonly items?: readonly DropdownMenuItemConfig[];
  /** Preferred popover placement relative to trigger. @default 'bottom start' */
  readonly placement?: DropdownMenuPlacement;
  /** Automatically flip placement when viewport space is insufficient. @default true */
  readonly shouldFlip?: boolean;
  /** Gap between trigger and menu popover in pixels. @default 6 */
  readonly offset?: number;
  /** Menu item density preset. @default 'md' */
  readonly size?: DropdownMenuSize;
  /** Selection mode for menu items. @default 'none' */
  readonly selectionMode?: DropdownMenuSelectionMode;
  /** Controlled selected keys. */
  readonly selectedKeys?: 'all' | Iterable<Key>;
  /** Uncontrolled initial selected keys. */
  readonly defaultSelectedKeys?: 'all' | Iterable<Key>;
  /** Fired when selection changes. */
  readonly onSelectionChange?: (keys: Selection) => void;
  /** Fired when an action item is activated. */
  readonly onAction?: (key: Key) => void;
  /** Closes menu after selecting an item. @default true (false for multiple) */
  readonly closeOnSelect?: boolean;
  /** Prevents scroll-lock blink on page open. @default true */
  readonly isNonModal?: boolean;
  /** Disables closing with the Escape key. @default false */
  readonly isKeyboardDismissDisabled?: boolean;
  /** Slot class name overrides. */
  readonly classNames?: DropdownMenuClassNames;
  /** Additional props forwarded to internal shorthand slots (`content`, `item`, `separator`, `submenu`). */
  readonly slotProps?: DropdownMenuSlotProps;
  /** Custom class names merged onto the menu list. */
  readonly className?: string;
  /** Inline style overrides for the popover surface. */
  readonly style?: CSSProperties;
  /** Compound children (`DropdownMenu.Trigger`, `DropdownMenu.Content`). */
  readonly children?: ReactNode;
}

/** Props for DropdownMenuTrigger. */
export interface DropdownMenuTriggerProps {
  /** Trigger element (must be pressable, e.g. `Button`). */
  readonly children: ReactNode;
}

/** Props for DropdownMenuContent. */
export interface DropdownMenuContentProps {
  /** Accessible label for the menu when no visible label is present. */
  readonly 'aria-label'?: string;
  /** Preferred popover placement relative to trigger. */
  readonly placement?: DropdownMenuPlacement;
  /** Automatically flip placement when viewport space is insufficient. */
  readonly shouldFlip?: boolean;
  /** Gap between trigger and menu popover in pixels. */
  readonly offset?: number;
  /** Selection mode override. */
  readonly selectionMode?: DropdownMenuSelectionMode;
  /** Controlled selected keys. */
  readonly selectedKeys?: 'all' | Iterable<Key>;
  /** Uncontrolled initial selected keys. */
  readonly defaultSelectedKeys?: 'all' | Iterable<Key>;
  /** Fired when selection changes. */
  readonly onSelectionChange?: (keys: Selection) => void;
  /** Fired when an action item is activated. */
  readonly onAction?: (key: Key) => void;
  /** Closes menu after selecting an item. */
  readonly closeOnSelect?: boolean;
  /** Prevents scroll-lock blink on page open. @default true */
  readonly isNonModal?: boolean;
  /** Disables closing with the Escape key. @default false */
  readonly isKeyboardDismissDisabled?: boolean;
  /** Custom class names merged onto the menu list. */
  readonly className?: string;
  /** Inline style overrides for the popover surface. */
  readonly style?: CSSProperties;
  /** Menu sections, items, separators, or submenus. */
  readonly children?: ReactNode;
}

/** Props for DropdownMenuItem. */
export interface DropdownMenuItemProps {
  /** Unique item identifier. */
  readonly id?: Key;
  /** Plain text value used for typeahead when children contain rich markup. */
  readonly textValue?: string;
  /** Optional secondary helper description. */
  readonly description?: ReactNode;
  /** Leading icon, avatar, or element. */
  readonly startContent?: ReactNode;
  /** Trailing badge, icon, or metadata. */
  readonly endContent?: ReactNode;
  /** Trailing keyboard shortcut hint. */
  readonly shortcut?: string;
  /** Semantic color accent. @default 'default' */
  readonly color?: DropdownMenuItemColor;
  /** Navigates as a link when provided. */
  readonly href?: string;
  /** Disables interaction for this item. @default false */
  readonly isDisabled?: boolean;
  /** Fired when this item is activated. */
  readonly onAction?: () => void;
  /** Closes the menu when activated. */
  readonly closeOnSelect?: boolean;
  /** Custom class names merged onto the item. */
  readonly className?: string;
  /** Visible item content. */
  readonly children?: ReactNode;
}

/** Props for DropdownMenuSection. */
export interface DropdownMenuSectionProps {
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for DropdownMenuLabel. */
export interface DropdownMenuLabelProps extends HTMLAttributes<HTMLElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for DropdownMenuSeparator. */
export interface DropdownMenuSeparatorProps {
  readonly className?: string;
}

/** Props for DropdownMenuShortcut. */
export interface DropdownMenuShortcutProps extends HTMLAttributes<HTMLElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for DropdownMenuSubmenu. */
export interface DropdownMenuSubmenuProps {
  /** Visible submenu trigger label. */
  readonly label: ReactNode;
  /** Optional leading icon for the submenu trigger item. */
  readonly startContent?: ReactNode;
  /** Optional plain text value for typeahead. */
  readonly textValue?: string;
  /** Disables opening this submenu. @default false */
  readonly isDisabled?: boolean;
  /** Custom class names merged onto the trigger item. */
  readonly className?: string;
  /** Child menu items rendered inside the nested submenu. */
  readonly children: ReactNode;
}
