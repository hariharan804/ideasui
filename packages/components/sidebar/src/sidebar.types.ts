import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  HTMLAttributes,
  Key,
  ReactNode,
} from 'react';

/** Edge where the Sidebar is anchored. */
export type SidebarSide = 'left' | 'right';

/** Visual framing variant for Sidebar. */
export type SidebarVariant = 'sidebar' | 'floating' | 'inset';

/** Desktop collapse behavior mode. */
export type SidebarCollapsible = 'offcanvas' | 'icon' | 'none';

/** Item configuration object used by the shorthand `items` prop. */
export interface SidebarItemConfig {
  /** Unique item identifier. */
  readonly id: Key;
  /** Visible navigation label. */
  readonly label: ReactNode;
  /** Optional navigation URL (renders `<a>` when provided). */
  readonly href?: string;
  /** Leading icon (remains visible in `icon` collapsed mode). */
  readonly icon?: ReactNode;
  /** Trailing notification count or metadata badge. */
  readonly badge?: ReactNode;
  /** Disables interaction for this item. @default false */
  readonly isDisabled?: boolean;
  /** Optional nested submenu items. */
  readonly children?: readonly SidebarItemConfig[];
}

/** Slot class name overrides for Sidebar. */
export interface SidebarClassNames {
  readonly base?: string;
  readonly header?: string;
  readonly content?: string;
  readonly footer?: string;
  readonly group?: string;
  readonly groupLabel?: string;
  readonly menu?: string;
  readonly item?: string;
  readonly separator?: string;
  readonly rail?: string;
}

/** Additional props forwarded to internal Sidebar shorthand slots. */
export interface SidebarSlotProps {
  readonly header?: SidebarSectionProps;
  readonly content?: SidebarSectionProps;
  readonly footer?: SidebarSectionProps;
  readonly group?: SidebarSectionProps;
  readonly menu?: SidebarMenuProps;
  readonly item?: Partial<SidebarItemProps>;
  readonly rail?: SidebarTriggerProps;
}

/** Props for SidebarProvider. */
export interface SidebarProviderProps extends HTMLAttributes<HTMLDivElement> {
  /** Controlled desktop collapsed state. */
  readonly isCollapsed?: boolean;
  /** Uncontrolled initial desktop collapsed state. @default false */
  readonly defaultCollapsed?: boolean;
  /** Fired when desktop collapsed state changes. */
  readonly onCollapsedChange?: (collapsed: boolean) => void;
  /** Controlled mobile drawer open state. */
  readonly isMobileOpen?: boolean;
  /** Fired when mobile drawer open state changes. */
  readonly onMobileOpenChange?: (open: boolean) => void;
  /** Enables `Cmd+B` / `Ctrl+B` toggle shortcut. @default true */
  readonly enableShortcut?: boolean;
  /** Layout children (`Sidebar` and `Sidebar.Inset`). */
  readonly children: ReactNode;
}

/** Props for the root Sidebar component (supports Shorthand and Compound APIs). */
export interface SidebarProps extends HTMLAttributes<HTMLElement> {
  /** Anchor side in layout. @default 'left' */
  readonly side?: SidebarSide;
  /** Visual framing variant. @default 'sidebar' */
  readonly variant?: SidebarVariant;
  /** Desktop collapse mode. @default 'icon' */
  readonly collapsible?: SidebarCollapsible;
  /** Shorthand header content. */
  readonly header?: ReactNode;
  /** Shorthand footer content. */
  readonly footer?: ReactNode;
  /** Shorthand navigation items. */
  readonly items?: readonly SidebarItemConfig[];
  /** Active item key for shorthand mode. */
  readonly activeKey?: Key;
  /** Fired when a shorthand navigation item is clicked. */
  readonly onNavigate?: (key: Key) => void;
  /** Accessible navigation landmark label. @default 'Sidebar navigation' */
  readonly 'aria-label'?: string;
  /** Slot class name overrides. */
  readonly classNames?: SidebarClassNames;
  /** Additional props forwarded to internal shorthand slots. */
  readonly slotProps?: SidebarSlotProps;
}

/** Props for SidebarHeader, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarInset. */
export interface SidebarSectionProps extends HTMLAttributes<HTMLElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for SidebarMenu. */
export interface SidebarMenuProps extends HTMLAttributes<HTMLUListElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for SidebarItem (renders `<a>` when `href` is set, `<button>` otherwise). */
export interface SidebarItemProps {
  /** Leading icon element. */
  readonly icon?: ReactNode;
  /** Trailing badge count or label. */
  readonly badge?: ReactNode;
  /** Marks this item as the current active route (`aria-current="page"`). @default false */
  readonly isActive?: boolean;
  /** Disables interaction for this item. @default false */
  readonly isDisabled?: boolean;
  /** Navigation URL (renders `<a>` when provided). */
  readonly href?: string;
  /** Explicit accessible label used when collapsed to `icon` mode. */
  readonly 'aria-label'?: string;
  /** Click handler. */
  readonly onClick?: () => void;
  readonly className?: string;
  readonly children?: ReactNode;
  readonly linkProps?: AnchorHTMLAttributes<HTMLAnchorElement>;
  readonly buttonProps?: ButtonHTMLAttributes<HTMLButtonElement>;
}

/** Props for SidebarSubmenu. */
export interface SidebarSubmenuProps {
  /** Visible parent label. */
  readonly label: ReactNode;
  /** Leading icon for the parent trigger. */
  readonly icon?: ReactNode;
  /** Initial expanded state. @default false */
  readonly defaultOpen?: boolean;
  /** Custom class names merged onto the trigger button. */
  readonly className?: string;
  /** Nested `Sidebar.Item` elements. */
  readonly children: ReactNode;
}

/** Props for SidebarTrigger & SidebarRail. */
export interface SidebarTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly 'aria-label'?: string;
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for SidebarSeparator. */
export interface SidebarSeparatorProps {
  readonly className?: string;
}
