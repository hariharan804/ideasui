import type { LinkRenderProps } from '@ideasui/link';
import type { CSSProperties, HTMLAttributes, ReactElement, ReactNode } from 'react';

/** Visual style variants for Breadcrumb. */
export type BreadcrumbVariant = 'default' | 'solid' | 'bordered';

/** Typography and spacing scale for Breadcrumb. */
export type BreadcrumbSize = 'sm' | 'md' | 'lg';

/** Slot class name overrides for Breadcrumb. */
export interface BreadcrumbClassNames {
  readonly base?: string;
  readonly list?: string;
  readonly item?: string;
  readonly separator?: string;
  readonly ellipsis?: string;
}

/** Additional props forwarded to internal Breadcrumb shorthand slots. */
export interface BreadcrumbSlotProps {
  readonly list?: HTMLAttributes<HTMLOListElement>;
  readonly item?: BreadcrumbItemProps;
  readonly separator?: BreadcrumbSeparatorProps;
  readonly ellipsis?: BreadcrumbEllipsisProps;
}

/** Shorthand configuration for a Breadcrumb item when using `items` prop. */
export interface BreadcrumbItemConfig {
  /** Visible item label. */
  readonly label: ReactNode;
  /** Destination URL for parent items. */
  readonly href?: string;
  /** Router render prop forwarded to `@ideasui/link`. */
  readonly as?: (props: LinkRenderProps) => ReactElement;
  /** Marks this item as the current active page (`aria-current="page"`). */
  readonly isCurrent?: boolean;
  /** Disables this specific item. */
  readonly isDisabled?: boolean;
  /** Optional leading icon or element. */
  readonly startContent?: ReactNode;
  /** Optional trailing icon or element. */
  readonly endContent?: ReactNode;
}

/** Props for the root Breadcrumb navigation component. */
export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {
  /** Shorthand item configs — renders `BreadcrumbItem` entries automatically. */
  readonly items?: readonly BreadcrumbItemConfig[];
  /** Visual style variant. @default 'default' */
  readonly variant?: BreadcrumbVariant;
  /** Size scale. @default 'md' */
  readonly size?: BreadcrumbSize;
  /** Custom separator rendered between items. @default '/' */
  readonly separator?: ReactNode;
  /** Maximum visible items before collapsing middle items with an ellipsis. */
  readonly maxItems?: number;
  /** Number of leading items kept visible when collapsed. @default 1 */
  readonly itemsBeforeCollapse?: number;
  /** Number of trailing items kept visible when collapsed. @default 2 */
  readonly itemsAfterCollapse?: number;
  /** Disables navigation on all items. @default false */
  readonly isDisabled?: boolean;
  /** Slot class name overrides. */
  readonly classNames?: BreadcrumbClassNames;
  /** Additional props forwarded to internal slots (`list`, `item`, `separator`, `ellipsis`). */
  readonly slotProps?: BreadcrumbSlotProps;
  /** Custom class names merged onto the root `<nav>` element. */
  readonly className?: string;
  /** Inline style overrides for the root element. */
  readonly style?: CSSProperties;
  /** Breadcrumb items (`BreadcrumbItem` elements). */
  readonly children?: ReactNode;
}

/** Props for an individual BreadcrumbItem entry. */
export interface BreadcrumbItemProps extends HTMLAttributes<HTMLLIElement> {
  /** Destination URL for parent items. */
  readonly href?: string;
  /** Router render prop forwarded to `@ideasui/link`. */
  readonly as?: (props: LinkRenderProps) => ReactElement;
  /** Marks the item as the current active page (`aria-current="page"`). @default false */
  readonly isCurrent?: boolean;
  /** Disables this specific item. @default false */
  readonly isDisabled?: boolean;
  /** Optional leading icon or element. */
  readonly startContent?: ReactNode;
  /** Optional trailing icon or element. */
  readonly endContent?: ReactNode;
  /** Custom class names merged onto the `<li>` element. */
  readonly className?: string;
  /** Item label content. */
  readonly children?: ReactNode;
}

/** Props for the BreadcrumbSeparator element. */
export interface BreadcrumbSeparatorProps extends HTMLAttributes<HTMLLIElement> {
  /** Custom class names merged onto the separator element. */
  readonly className?: string;
  /** Separator content. Falls back to the root `separator` prop (`'/'`). */
  readonly children?: ReactNode;
}

/** Props for the BreadcrumbEllipsis collapsed overflow marker. */
export interface BreadcrumbEllipsisProps extends HTMLAttributes<HTMLLIElement> {
  /** Accessible label announcing collapsed items. @default 'More' */
  readonly 'aria-label'?: string;
  /** Custom class names merged onto the ellipsis element. */
  readonly className?: string;
  /** Custom ellipsis content. Defaults to `'…'`. */
  readonly children?: ReactNode;
}
