import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

/** Visual button style variant for Pagination. */
export type PaginationVariant =
  'solid' | 'flat' | 'outline' | 'ghost' | 'bordered' | 'minimal' | 'pill';

/** Layout arrangement preset for Pagination. */
export type PaginationLayout = 'default' | 'split' | 'centered';

/** Active page semantic color token for Pagination. */
export type PaginationColor = 'primary' | 'secondary' | 'tertiary' | 'neutral';

/** Control height and font-size preset for Pagination. */
export type PaginationSize = 'sm' | 'md' | 'lg';

/** Corner radius preset for Pagination buttons. */
export type PaginationRadius = 'none' | 'sm' | 'md' | 'lg' | 'full';

/** Information passed to `formatSummary` for rendering custom record/page summaries. */
export interface PaginationSummaryInfo {
  readonly start: number;
  readonly end: number;
  readonly totalRecords?: number;
  readonly page: number;
  readonly total: number;
  readonly pageSize: number;
}

/** Slot class name overrides for Pagination. */
export interface PaginationClassNames {
  readonly base?: string;
  readonly list?: string;
  readonly item?: string;
  readonly active?: string;
  readonly control?: string;
  readonly ellipsis?: string;
  readonly info?: string;
  readonly meta?: string;
  readonly pageSize?: string;
  readonly pageSizeLabel?: string;
  readonly pageSizeSelect?: string;
}

/** Additional props forwarded to internal Pagination shorthand slots. */
export interface PaginationSlotProps {
  readonly meta?: HTMLAttributes<HTMLDivElement>;
  readonly info?: PaginationInfoProps;
  readonly pageSize?: PaginationPageSizeProps;
  readonly list?: PaginationListProps;
  readonly item?: Partial<PaginationItemProps>;
  readonly previous?: PaginationControlProps;
  readonly next?: PaginationControlProps;
  readonly first?: PaginationControlProps;
  readonly last?: PaginationControlProps;
  readonly ellipsis?: PaginationEllipsisProps;
}

/** Props for the root Pagination component (supports Shorthand and Compound APIs). */
export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  /** Total number of pages (1-indexed). Optional when `totalRecords` is provided. */
  readonly total?: number;
  /** Total number of records/rows. Automatically computes total pages from `pageSize`. */
  readonly totalRecords?: number;
  /** Controlled active page (1-indexed). */
  readonly page?: number;
  /** Uncontrolled initial active page. @default 1 */
  readonly defaultPage?: number;
  /** Fired when active page changes. */
  readonly onChange?: (page: number) => void;
  /** Controlled rows/items per page. */
  readonly pageSize?: number;
  /** Uncontrolled initial rows/items per page. @default 10 */
  readonly defaultPageSize?: number;
  /** Available page size options for the rows-per-page selector. @default [10, 20, 50, 100] */
  readonly pageSizeOptions?: readonly number[];
  /** Fired when rows/items per page changes (also resets active page to 1). */
  readonly onPageSizeChange?: (pageSize: number) => void;
  /** Number of sibling pages displayed on each side of current page. @default 1 */
  readonly siblings?: number;
  /** Number of boundary pages displayed at start and end. @default 1 */
  readonly boundaries?: number;
  /** Show Previous and Next buttons. @default true */
  readonly showControls?: boolean;
  /** Show First and Last page jump buttons. @default false */
  readonly showEdges?: boolean;
  /** Show text labels ("Previous" / "Next") next to control icons. @default false */
  readonly showLabels?: boolean;
  /** Show the record/page summary (e.g. "Showing 1-10 of 120 results"). @default false */
  readonly showSummary?: boolean;
  /** Optional custom renderer for the summary label. */
  readonly formatSummary?: (info: PaginationSummaryInfo) => ReactNode;
  /** Show the "Rows per page" selector control. @default false */
  readonly showPageSize?: boolean;
  /** Label shown before the rows-per-page selector. @default 'Rows per page' */
  readonly pageSizeLabel?: string;
  /** Render items in a joined compact group without gaps. @default false */
  readonly isCompact?: boolean;
  /** Wrap around from last page to first and vice versa. @default false */
  readonly loop?: boolean;
  /** Disable all pagination controls. @default false */
  readonly isDisabled?: boolean;
  /** Visual button style variant. @default 'solid' */
  readonly variant?: PaginationVariant;
  /** Layout arrangement preset (`default`, `split`, `centered`). Defaults to `'split'` when `showSummary` or `showPageSize` is enabled, otherwise `'default'`. */
  readonly layout?: PaginationLayout;
  /** Active page semantic color. @default 'primary' */
  readonly color?: PaginationColor;
  /** Button size preset. @default 'md' */
  readonly size?: PaginationSize;
  /** Corner radius preset. @default 'md' */
  readonly radius?: PaginationRadius;
  /** Optional URL builder to render page controls as `<a>` links. */
  readonly getHref?: (page: number) => string;
  /** Accessible navigation landmark label. @default 'Pagination' */
  readonly 'aria-label'?: string;
  /** Slot class name overrides. */
  readonly classNames?: PaginationClassNames;
  /** Additional props forwarded to internal shorthand slots. */
  readonly slotProps?: PaginationSlotProps;
  /** Optional compound children. */
  readonly children?: ReactNode;
}

/** Props for PaginationList. */
export interface PaginationListProps extends HTMLAttributes<HTMLUListElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for PaginationItem. */
export interface PaginationItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Page number this item represents (1-indexed). */
  readonly page: number;
  /** Overrides active page state. */
  readonly isActive?: boolean;
  /** Optional URL override to render as an `<a>` link. */
  readonly href?: string;
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for PaginationPrevious / Next / First / Last buttons. */
export interface PaginationControlProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible button label. */
  readonly 'aria-label'?: string;
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for PaginationEllipsis. */
export interface PaginationEllipsisProps extends HTMLAttributes<HTMLLIElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for PaginationInfo. */
export interface PaginationInfoProps extends HTMLAttributes<HTMLParagraphElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for PaginationPageSize ("Rows per page" selector). */
export interface PaginationPageSizeProps extends HTMLAttributes<HTMLDivElement> {
  /** Custom label text displayed before the select control. @default 'Rows per page' */
  readonly label?: string;
  /** Override available page size options. */
  readonly options?: readonly number[];
  readonly className?: string;
}
