'use client';

import type { TableProps, TableRowData } from './table.types';
import type { CSSProperties, ForwardedRef, JSX } from 'react';

import { forwardRef, useMemo } from 'react';
import { table as tableRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { TableBody } from './table-body';
import { TableCaption } from './table-caption';
import { TableCell } from './table-cell';
import { TableContext } from './table-context';
import { TableFooter } from './table-footer';
import { TableHead } from './table-head';
import { TableHeader } from './table-header';
import { TableRow } from './table-row';
import { renderShorthandTable } from './table-shorthand';
import { useTableState } from './use-table-state';

function resolveWrapperStyle(
  maxHeight: string | number | undefined,
  hasPinnedColumns: boolean,
  variant: string,
  baseStyle: CSSProperties | undefined,
): CSSProperties | undefined {
  const flushPadding =
    hasPinnedColumns && variant === 'inset' ? { paddingInline: 0, paddingBlockEnd: 0 } : undefined;
  const maxHeightStyle = maxHeight === undefined ? undefined : { maxHeight };

  if (!baseStyle && !flushPadding && !maxHeightStyle) {
    return undefined;
  }

  return { ...baseStyle, ...flushPadding, ...maxHeightStyle };
}

function getPinnedDataAttr(hasPinnedColumns: boolean): 'true' | undefined {
  return hasPinnedColumns ? 'true' : undefined;
}

/**
 * Table displays structured tabular data with semantic HTML, responsive overflow,
 * enterprise framing variants (including `inset`), sorting, row selection, expandable rows,
 * column resizing, sticky headers, and empty/loading states.
 */
const TableInner = <TRow extends TableRowData = TableRowData>(
  props: TableProps<TRow>,
  reference: ForwardedRef<HTMLTableElement>,
): JSX.Element => {
  const {
    variant = 'default',
    size = 'md',
    radius = 'lg',
    captionSide = 'bottom',
    isHoverable = false,
    isStickyHeader = false,
    isFullWidth = true,
    isHeaderHidden = false,
    maxHeight,
    isLoading = false,
    loadingContent,
    columns,
    rows = [],
    getRowKey,
    onRowClick,
    caption,
    emptyContent,
    sortDescriptor,
    defaultSortDescriptor,
    onSortChange,
    selectionMode = 'none',
    selectedKeys,
    defaultSelectedKeys,
    onSelectionChange,
    treeColumn,
    expandedKeys,
    defaultExpandedKeys,
    onExpandedChange,
    classNames,
    slotProps,
    className,
    style,
    children,
    ...rest
  } = props;

  const tableState = useTableState({
    rows,
    columns,
    getRowKey,
    sortDescriptor,
    defaultSortDescriptor,
    onSortChange,
    selectionMode,
    selectedKeys,
    defaultSelectedKeys,
    onSelectionChange,
    treeColumn,
    expandedKeys,
    defaultExpandedKeys,
    onExpandedChange,
  });

  const styles = useMemo(
    () =>
      tableRecipe({
        variant,
        size,
        radius,
        captionSide,
        isFullWidth,
        isHoverable,
        isStickyHeader,
        isHeaderHidden,
      }),
    [variant, size, radius, captionSide, isFullWidth, isHoverable, isStickyHeader, isHeaderHidden],
  );

  const contextValue = useMemo(
    () => ({
      variant,
      size,
      captionSide,
      isHoverable,
      isStickyHeader,
      isHeaderHidden,
      styles,
      classNames,
    }),
    [variant, size, captionSide, isHoverable, isStickyHeader, isHeaderHidden, styles, classNames],
  );

  const isShorthand = columns !== undefined;
  const hasPinnedColumns = isShorthand && columns.some((col) => col.fixed !== undefined);
  const wrapperStyle = resolveWrapperStyle(
    maxHeight,
    hasPinnedColumns,
    variant,
    slotProps?.wrapper?.style,
  );

  return (
    <TableContext.Provider value={contextValue}>
      <div
        {...slotProps?.wrapper}
        className={cn(styles.wrapper(), classNames?.wrapper, slotProps?.wrapper?.className)}
        data-has-pinned={getPinnedDataAttr(hasPinnedColumns)}
        data-slot="table-wrapper"
        style={wrapperStyle}
        tabIndex={slotProps?.wrapper?.tabIndex ?? 0}
      >
        <table
          ref={reference}
          className={cn(
            styles.table(),
            hasPinnedColumns && 'border-separate border-spacing-0',
            classNames?.table,
            className,
          )}
          data-size={size}
          data-slot="table"
          data-variant={variant}
          style={style}
          {...rest}
        >
          {isShorthand
            ? renderShorthandTable({
                columns,
                rows: tableState.displayedRows,
                flatRows: tableState.flatRows,
                styles,
                caption,
                captionSide,
                emptyContent,
                isLoading,
                loadingContent,
                getRowKey,
                onRowClick,
                sortDescriptor: tableState.activeSort,
                onSortColumn: tableState.handleSortColumn,
                selectionMode,
                selectedKeys: tableState.activeSelected,
                onToggleRow: tableState.handleToggleRow,
                onToggleAll: tableState.handleToggleAll,
                treeColumn,
                expandedKeys: tableState.activeExpanded,
                onToggleExpand: tableState.handleToggleExpand,
                columnWidths: tableState.columnWidths,
                onResizeColumn: tableState.handleResizeColumn,
              })
            : children}
        </table>
      </div>
    </TableContext.Provider>
  );
};

const TableBase = forwardRef(TableInner) as <TRow extends TableRowData = TableRowData>(
  props: TableProps<TRow> & { ref?: ForwardedRef<HTMLTableElement> },
) => JSX.Element;

(TableBase as { displayName?: string }).displayName = 'IdeasUI.Table';

export type TableComponent = typeof TableBase & {
  displayName: string;
  Header: typeof TableHeader;
  Body: typeof TableBody;
  Footer: typeof TableFooter;
  Row: typeof TableRow;
  Head: typeof TableHead;
  Cell: typeof TableCell;
  Caption: typeof TableCaption;
};

export const Table = TableBase as TableComponent;

Table.Header = TableHeader;
Table.Body = TableBody;
Table.Footer = TableFooter;
Table.Row = TableRow;
Table.Head = TableHead;
Table.Cell = TableCell;
Table.Caption = TableCaption;
