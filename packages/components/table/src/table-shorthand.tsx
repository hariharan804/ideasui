'use client';

import type {
  TableColumnDef,
  TableProps,
  TableRowData,
  TableSelectionMode,
  TableSortDescriptor,
} from './table.types';
import type { FlattenedRow, PinnedColumnsLayout } from './table-utils';
import type { TableReturnType } from '@ideasui/theme/recipes';
import type { JSX, Key, ReactNode } from 'react';

import { Checkbox } from '@ideasui/checkbox';

import { TableBody } from './table-body';
import { TableCaption } from './table-caption';
import { TableCell } from './table-cell';
import { TableHead } from './table-head';
import { TableHeader } from './table-header';
import { TableRow } from './table-row';
import {
  computePinnedLayout,
  getPinnedCellClass,
  getPinnedCellStyle,
  getSelectionSummary,
  resolveCellContent,
  startColumnResize,
} from './table-utils';

export { getRowId, sortRows } from './table-utils';

function renderSortIcon(direction?: 'ascending' | 'descending'): JSX.Element {
  return (
    <svg
      aria-hidden="true"
      className={`size-3.5 shrink-0 transition-transform duration-150 ${
        direction === 'descending' ? 'rotate-180' : ''
      } ${direction ? 'text-content-primary opacity-100' : 'text-content-muted opacity-50'}`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.75}
      viewBox="0 0 24 24"
    >
      <path d="m18 15-6-6-6 6" />
    </svg>
  );
}

function renderExpandChevron(isExpanded: boolean): JSX.Element {
  return (
    <svg
      aria-hidden="true"
      className={`size-4 shrink-0 transition-transform duration-150 ${
        isExpanded ? 'rotate-90' : 'rtl:rotate-180'
      }`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.75}
      viewBox="0 0 24 24"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export interface ShorthandTableConfig<TRow extends TableRowData> {
  readonly columns: readonly TableColumnDef<TRow>[];
  readonly rows: readonly TRow[];
  readonly flatRows: readonly FlattenedRow<TRow>[];
  readonly styles: TableReturnType;
  readonly caption?: ReactNode;
  readonly captionSide: NonNullable<TableProps<TRow>['captionSide']>;
  readonly emptyContent?: ReactNode;
  readonly isLoading: boolean;
  readonly loadingContent?: ReactNode;
  readonly getRowKey?: (row: TRow, rowIndex: number) => Key;
  readonly onRowClick?: (row: TRow, rowIndex: number) => void;
  readonly sortDescriptor?: TableSortDescriptor;
  readonly onSortColumn: (columnKey: string) => void;
  readonly selectionMode: TableSelectionMode;
  readonly selectedKeys: ReadonlySet<string | number>;
  readonly onToggleRow: (key: string | number) => void;
  readonly onToggleAll: () => void;
  readonly treeColumn?: string;
  readonly expandedKeys: ReadonlySet<string | number>;
  readonly onToggleExpand: (key: string | number) => void;
  readonly columnWidths: Record<string, number>;
  readonly onResizeColumn: (columnKey: string, width: number) => void;
}

const PINNED_SELECTION_STYLE = {
  position: 'sticky' as const,
  insetInlineStart: 0,
  width: '44px',
  minWidth: '44px',
  maxWidth: '44px',
  boxSizing: 'border-box' as const,
};

function renderSpanningRow(colSpan: number, content: ReactNode): JSX.Element {
  return (
    <TableRow>
      <TableCell align="center" className="text-content-muted py-10" colSpan={Math.max(1, colSpan)}>
        {content}
      </TableCell>
    </TableRow>
  );
}

function renderTreeCellContent<TRow extends TableRowData>(
  column: TableColumnDef<TRow>,
  item: FlattenedRow<TRow>,
  isExpanded: boolean,
  onToggleExpand: (key: string | number) => void,
): JSX.Element {
  const content = resolveCellContent(column, item.row, item.rowIndex);
  const indentPx = item.depth * 20;

  return (
    <div className="flex items-center gap-1.5" style={{ paddingInlineStart: `${indentPx}px` }}>
      {item.hasChildren ? (
        <button
          aria-expanded={isExpanded}
          aria-label={isExpanded ? 'Collapse row' : 'Expand row'}
          className="text-content-muted hover:text-content-primary focus-visible:outline-border-focus inline-flex size-5 cursor-pointer items-center justify-center rounded outline-none focus-visible:outline-2"
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onToggleExpand(item.rowKey);
          }}
        >
          {renderExpandChevron(isExpanded)}
        </button>
      ) : (
        <span aria-hidden="true" className="inline-block size-5 shrink-0" />
      )}
      <span>{content}</span>
    </div>
  );
}

function renderBodyContent<TRow extends TableRowData>(
  config: ShorthandTableConfig<TRow>,
  pinnedLayout: PinnedColumnsLayout,
): ReactNode {
  const {
    rows,
    flatRows,
    styles,
    columns,
    emptyContent,
    isLoading,
    loadingContent,
    onRowClick,
    selectionMode,
    selectedKeys,
    onToggleRow,
    treeColumn,
    expandedKeys,
    onToggleExpand,
    columnWidths,
  } = config;
  const hasSelection = selectionMode !== 'none';
  const colSpan = columns.length + (hasSelection ? 1 : 0);

  if (isLoading) {
    return renderSpanningRow(colSpan, loadingContent ?? 'Loading...');
  }

  if (rows.length === 0) {
    return renderSpanningRow(colSpan, emptyContent ?? 'No data available');
  }

  return flatRows.map((item) => {
    const isSelected = selectedKeys.has(item.rowKey);
    const isExpanded = expandedKeys.has(item.rowKey);

    return (
      <TableRow
        key={item.rowKey}
        className={onRowClick ? 'cursor-pointer' : undefined}
        isSelected={isSelected}
        onClick={onRowClick ? () => onRowClick(item.row, item.rowIndex) : undefined}
      >
        {hasSelection ? (
          <TableCell
            align="center"
            className={`${styles.selectionCell()} ${
              pinnedLayout.pinSelection
                ? 'bg-surface z-10 [box-shadow:-1px_0_0_0_oklch(var(--ideasui-color-surface)),1px_0_0_0_oklch(var(--ideasui-color-surface))]'
                : ''
            }`}
            data-fixed={pinnedLayout.pinSelection ? 'start' : undefined}
            style={pinnedLayout.pinSelection ? PINNED_SELECTION_STYLE : undefined}
            onClick={(event) => event.stopPropagation()}
          >
            <Checkbox
              aria-label={`Select row ${item.rowKey}`}
              className={styles.checkbox()}
              isSelected={isSelected}
              size="sm"
              onChange={() => onToggleRow(item.rowKey)}
            />
          </TableCell>
        ) : null}
        {columns.map((column) => {
          const width = columnWidths[column.key] ?? column.width;
          const isTree = treeColumn === column.key;
          const pinMeta = pinnedLayout.metaByKey[column.key];

          return (
            <TableCell
              key={column.key}
              align={column.align}
              className={`${column.className ?? ''} ${getPinnedCellClass(pinMeta, false)}`}
              data-fixed={pinMeta?.side}
              style={getPinnedCellStyle(pinMeta, width, column.minWidth)}
            >
              {isTree
                ? renderTreeCellContent(column, item, isExpanded, onToggleExpand)
                : resolveCellContent(column, item.row, item.rowIndex)}
            </TableCell>
          );
        })}
      </TableRow>
    );
  });
}

export function renderShorthandTable<TRow extends TableRowData>(
  config: ShorthandTableConfig<TRow>,
): JSX.Element {
  const {
    columns,
    rows,
    styles,
    caption,
    captionSide,
    getRowKey,
    sortDescriptor,
    onSortColumn,
    selectionMode,
    selectedKeys,
    onToggleAll,
    columnWidths,
    onResizeColumn,
  } = config;

  const hasSelection = selectionMode !== 'none';
  const pinnedLayout = computePinnedLayout(columns, columnWidths, hasSelection);
  const { allSelected, someSelected } = hasSelection
    ? getSelectionSummary(rows, selectedKeys, getRowKey)
    : { allSelected: false, someSelected: false };

  return (
    <>
      {caption === undefined ? null : <TableCaption side={captionSide}>{caption}</TableCaption>}
      <TableHeader>
        <TableRow>
          {hasSelection ? (
            <TableHead
              align="center"
              className={`${styles.selectionCell()} ${
                pinnedLayout.pinSelection
                  ? 'bg-surface-subtle z-20 [box-shadow:-1px_0_0_0_oklch(var(--ideasui-color-surface-subtle)),1px_0_0_0_oklch(var(--ideasui-color-surface-subtle))]'
                  : ''
              }`}
              data-fixed={pinnedLayout.pinSelection ? 'start' : undefined}
              style={pinnedLayout.pinSelection ? PINNED_SELECTION_STYLE : undefined}
            >
              {selectionMode === 'multiple' ? (
                <Checkbox
                  aria-label="Select all rows"
                  className={styles.checkbox()}
                  isIndeterminate={someSelected}
                  isSelected={allSelected}
                  size="sm"
                  onChange={onToggleAll}
                />
              ) : null}
            </TableHead>
          ) : null}
          {columns.map((column) => {
            const isSorted = sortDescriptor?.column === column.key;
            const width = columnWidths[column.key] ?? column.width;
            const pinMeta = pinnedLayout.metaByKey[column.key];

            return (
              <TableHead
                key={column.key}
                align={column.align}
                aria-sort={isSorted ? sortDescriptor.direction : undefined}
                className={`relative ${column.headerClassName ?? ''} ${getPinnedCellClass(pinMeta, true)}`}
                data-fixed={pinMeta?.side}
                style={getPinnedCellStyle(pinMeta, width, column.minWidth)}
              >
                {column.allowsSorting ? (
                  <button
                    className={styles.sortButton()}
                    type="button"
                    onClick={() => onSortColumn(column.key)}
                  >
                    <span>{column.label}</span>
                    {renderSortIcon(isSorted ? sortDescriptor.direction : undefined)}
                  </button>
                ) : (
                  column.label
                )}
                {column.allowsResizing ? (
                  <span
                    aria-hidden="true"
                    className="group/resizer absolute inset-y-0 -end-1.5 z-10 flex w-3 cursor-col-resize touch-none items-center justify-center select-none"
                    data-slot="table-resize-handle"
                    onPointerDown={(event) => startColumnResize(event, column.key, onResizeColumn)}
                  >
                    <span className="bg-content-muted/40 group-hover/resizer:bg-primary group-active/resizer:bg-primary h-4 w-[2px] rounded-full transition-[background-color,width,height] duration-150 group-hover/resizer:h-5 group-hover/resizer:w-[3px] motion-reduce:transition-none" />
                  </span>
                ) : null}
              </TableHead>
            );
          })}
        </TableRow>
      </TableHeader>
      <TableBody>{renderBodyContent(config, pinnedLayout)}</TableBody>
    </>
  );
}
