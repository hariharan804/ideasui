import type {
  CSSProperties,
  HTMLAttributes,
  Key,
  ReactNode,
  TableHTMLAttributes,
  TdHTMLAttributes,
  ThHTMLAttributes,
} from 'react';

/** Visual framing preset for Table. */
export type TableVariant =
  | 'default'
  | 'bordered'
  | 'striped'
  | 'minimal'
  | 'elevated'
  | 'compact'
  | 'inset'
  | 'floating'
  | 'glass'
  | 'soft';

/** Sort direction for sortable table columns. */
export type TableSortDirection = 'ascending' | 'descending';

/** Sort state descriptor for Table. */
export interface TableSortDescriptor {
  readonly column: string;
  readonly direction: TableSortDirection;
}

/** Row selection mode for shorthand Table. */
export type TableSelectionMode = 'none' | 'single' | 'multiple';

/** Cell padding and font-size density preset for Table. */
export type TableSize = 'sm' | 'md' | 'lg';

/** Corner radius preset for the Table wrapper container. */
export type TableRadius = 'none' | 'sm' | 'md' | 'lg';

/** Logical horizontal alignment for column headers and cells (RTL-safe). */
export type TableAlign = 'start' | 'center' | 'end';

/** Logical sticky pinning side for columns (RTL-safe). */
export type TableColumnPin = 'start' | 'end';

/** Placement of the accessible `<caption>` element. */
export type TableCaptionSide = 'top' | 'bottom';

/** Column definition used by the shorthand `columns` prop. */
export interface TableColumnDef<TRow extends TableRowData = TableRowData> {
  /** Unique column key matching a property on each row object. */
  readonly key: string;
  /** Visible column header label. */
  readonly label: ReactNode;
  /** Horizontal alignment for header and body cells. @default 'start' */
  readonly align?: TableAlign;
  /** Optional explicit CSS width (e.g. `'180px'`, `'25%'`, or number in px). */
  readonly width?: string | number;
  /** Optional minimum CSS width for responsive horizontal scrolling. */
  readonly minWidth?: string | number;
  /** Pins the column to the logical `'start'` or `'end'` edge during horizontal scrolling. */
  readonly fixed?: TableColumnPin;
  /** Optional class name applied to body cells in this column. */
  readonly className?: string;
  /** Optional class name applied to this column's header cell. */
  readonly headerClassName?: string;
  /** Enables sorting on this column in shorthand mode. @default false */
  readonly allowsSorting?: boolean;
  /** Optional sort value extractor (useful when cells contain JSX like `<Chip>` or `<Avatar>`). */
  readonly sortValue?: (row: TRow) => string | number;
  /** Enables drag-to-resize on this column header in shorthand mode. @default false */
  readonly allowsResizing?: boolean;
  /** Optional custom cell renderer. */
  readonly render?: (row: TRow, rowIndex: number, column: TableColumnDef<TRow>) => ReactNode;
}

/** Function renderer allowed directly on a row cell value. */
export type TableCellRenderer<TRow extends TableRowData = TableRowData> = (
  row: TRow,
  rowIndex: number,
  column: TableColumnDef<TRow>,
) => ReactNode;

/** Static content or dynamic render function for a row cell value. */
export type TableCellValue<TRow extends TableRowData = TableRowData> =
  ReactNode | TableCellRenderer<TRow>;

/** Row record shape used by the shorthand `rows` prop. */
export interface TableRowData {
  /** Unique row identifier. */
  readonly id?: string | number;
  /** Nested child rows rendered when expandable (`treeColumn` is set). */
  readonly children?: readonly TableRowData[];
  readonly [key: string]: ReactNode | readonly TableRowData[] | TableCellRenderer<TableRowData>;
}

/** Slot class name overrides for Table. */
export interface TableClassNames {
  readonly wrapper?: string;
  readonly table?: string;
  readonly caption?: string;
  readonly header?: string;
  readonly body?: string;
  readonly footer?: string;
  readonly row?: string;
  readonly head?: string;
  readonly cell?: string;
}

/** Optional slot prop overrides for the scroll wrapper container. */
export interface TableSlotProps {
  readonly wrapper?: HTMLAttributes<HTMLDivElement>;
}

/** Props for the root Table component (supports Compound and Shorthand APIs). */
export interface TableProps<
  TRow extends TableRowData = TableRowData,
> extends TableHTMLAttributes<HTMLTableElement> {
  /** Visual table framing variant. @default 'default' */
  readonly variant?: TableVariant;
  /** Cell padding and font-size density preset. @default 'md' */
  readonly size?: TableSize;
  /** Corner radius preset for the wrapper container. @default 'lg' */
  readonly radius?: TableRadius;
  /** Vertical placement of `Table.Caption`. @default 'bottom' */
  readonly captionSide?: TableCaptionSide;
  /** Highlights rows on pointer hover. @default false */
  readonly isHoverable?: boolean;
  /** Pins `<thead>` while scrolling vertically. @default false */
  readonly isStickyHeader?: boolean;
  /** Stretches table to fill wrapper width. @default true */
  readonly isFullWidth?: boolean;
  /** Visually hides `<thead>` while keeping it accessible to screen readers. @default false */
  readonly isHeaderHidden?: boolean;
  /** Optional max height for the scroll wrapper (useful with `isStickyHeader`). */
  readonly maxHeight?: string | number;
  /** Shows loading state inside the shorthand table body. @default false */
  readonly isLoading?: boolean;
  /** Custom loading content rendered when `isLoading` is true. */
  readonly loadingContent?: ReactNode;
  /** Shorthand column definitions. */
  readonly columns?: readonly TableColumnDef<TRow>[];
  /** Shorthand row objects. */
  readonly rows?: readonly TRow[];
  /** Custom row key extractor for shorthand rows (defaults to `row.id ?? rowIndex`). */
  readonly getRowKey?: (row: TRow, rowIndex: number) => Key;
  /** Optional click handler invoked when a shorthand row is clicked. */
  readonly onRowClick?: (row: TRow, rowIndex: number) => void;
  /** Shorthand caption text rendered in `TableCaption`. */
  readonly caption?: ReactNode;
  /** Fallback content rendered when `rows` is empty. */
  readonly emptyContent?: ReactNode;
  /** Controlled sort descriptor for sortable shorthand columns. */
  readonly sortDescriptor?: TableSortDescriptor;
  /** Uncontrolled initial sort descriptor. */
  readonly defaultSortDescriptor?: TableSortDescriptor;
  /** Fired when a sortable column header is clicked. */
  readonly onSortChange?: (descriptor: TableSortDescriptor) => void;
  /** Enables row selection checkboxes in shorthand mode. @default 'none' */
  readonly selectionMode?: TableSelectionMode;
  /** Controlled set of selected row keys. */
  readonly selectedKeys?: ReadonlySet<string | number>;
  /** Uncontrolled initial set of selected row keys. */
  readonly defaultSelectedKeys?: ReadonlySet<string | number>;
  /** Fired when row selection changes. */
  readonly onSelectionChange?: (keys: Set<string | number>) => void;
  /** Column key that renders expand/collapse chevrons and indentation for nested `row.children`. */
  readonly treeColumn?: string;
  /** Controlled set of expanded row keys. */
  readonly expandedKeys?: ReadonlySet<string | number>;
  /** Uncontrolled initial set of expanded row keys. */
  readonly defaultExpandedKeys?: ReadonlySet<string | number>;
  /** Fired when expanded rows change. */
  readonly onExpandedChange?: (keys: Set<string | number>) => void;
  /** Slot class name overrides. */
  readonly classNames?: TableClassNames;
  /** Slot HTML prop overrides. */
  readonly slotProps?: TableSlotProps;
  /** Inline style overrides applied to the `<table>` element. */
  readonly style?: CSSProperties;
}

/** Props for TableHeader (`<thead>`). */
export interface TableHeaderProps extends HTMLAttributes<HTMLTableSectionElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for TableBody (`<tbody>`). */
export interface TableBodyProps extends HTMLAttributes<HTMLTableSectionElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for TableFooter (`<tfoot>`). */
export interface TableFooterProps extends HTMLAttributes<HTMLTableSectionElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for TableRow (`<tr>`). */
export interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
  /** Highlights this row as selected. @default false */
  readonly isSelected?: boolean;
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for TableHead (`<th>`). */
export interface TableHeadProps extends Omit<ThHTMLAttributes<HTMLTableCellElement>, 'align'> {
  /** Horizontal header alignment. @default 'start' */
  readonly align?: TableAlign;
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for TableCell (`<td>`). */
export interface TableCellProps extends Omit<TdHTMLAttributes<HTMLTableCellElement>, 'align'> {
  /** Horizontal cell alignment. @default 'start' */
  readonly align?: TableAlign;
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for TableCaption (`<caption>`). */
export interface TableCaptionProps extends HTMLAttributes<HTMLTableCaptionElement> {
  /** Vertical placement relative to the table. */
  readonly side?: TableCaptionSide;
  readonly className?: string;
  readonly children?: ReactNode;
}
