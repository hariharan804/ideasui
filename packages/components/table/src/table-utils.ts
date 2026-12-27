import type {
  TableColumnDef,
  TableColumnPin,
  TableRowData,
  TableSortDescriptor,
} from './table.types';
import type { CSSProperties, Key, PointerEvent as ReactPointerEvent, ReactNode } from 'react';

const SELECTION_COLUMN_WIDTH_PX = 44;

export interface PinnedColumnMeta {
  readonly side: TableColumnPin;
  readonly offset: number;
  readonly isEdge: boolean;
}

export interface PinnedColumnsLayout {
  readonly hasPinned: boolean;
  readonly pinSelection: boolean;
  readonly metaByKey: Record<string, PinnedColumnMeta>;
}

function parseWidthPx(width?: string | number): number {
  if (typeof width === 'number') {
    return width;
  }

  if (typeof width === 'string' && width.trim().endsWith('px')) {
    const parsed = Number.parseFloat(width);

    return Number.isFinite(parsed) ? parsed : 0;
  }

  return 0;
}

export function computePinnedLayout<TRow extends TableRowData>(
  columns: readonly TableColumnDef<TRow>[],
  columnWidths: Record<string, number>,
  hasSelection: boolean,
): PinnedColumnsLayout {
  const startCols = columns.filter((col) => col.fixed === 'start');
  const endCols = columns.filter((col) => col.fixed === 'end');
  const hasPinned = startCols.length > 0 || endCols.length > 0;
  const pinSelection = hasSelection && startCols.length > 0;
  const metaByKey: Record<string, PinnedColumnMeta> = {};

  let startOffset = pinSelection ? SELECTION_COLUMN_WIDTH_PX : 0;

  for (const [index, col] of startCols.entries()) {
    metaByKey[col.key] = {
      side: 'start',
      offset: startOffset,
      isEdge: index === startCols.length - 1,
    };
    startOffset += columnWidths[col.key] ?? parseWidthPx(col.width ?? col.minWidth);
  }

  let endOffset = 0;

  for (let index = endCols.length - 1; index >= 0; index -= 1) {
    const col = endCols[index];

    metaByKey[col.key] = {
      side: 'end',
      offset: endOffset,
      isEdge: index === 0,
    };
    endOffset += columnWidths[col.key] ?? parseWidthPx(col.width ?? col.minWidth);
  }

  return { hasPinned, pinSelection, metaByKey };
}

export function getPinnedCellStyle(
  meta: PinnedColumnMeta | undefined,
  width: string | number | undefined,
  minWidth: string | number | undefined,
): CSSProperties {
  if (!meta) {
    return { width, minWidth };
  }

  const resolvedWidth = width ?? minWidth;
  const base: CSSProperties = {
    width: resolvedWidth,
    minWidth: resolvedWidth,
    maxWidth: resolvedWidth,
    boxSizing: 'border-box',
    position: 'sticky',
  };

  if (meta.side === 'start') {
    return { ...base, insetInlineStart: `${meta.offset}px` };
  }

  return { ...base, insetInlineEnd: `${meta.offset}px` };
}

export function getPinnedCellClass(meta: PinnedColumnMeta | undefined, isHeader: boolean): string {
  if (!meta) {
    return '';
  }

  if (isHeader) {
    if (!meta.isEdge) {
      return 'bg-surface-subtle z-20 [box-shadow:-1px_0_0_0_oklch(var(--ideasui-color-surface-subtle)),1px_0_0_0_oklch(var(--ideasui-color-surface-subtle))]';
    }

    return meta.side === 'start'
      ? 'bg-surface-subtle z-20 border-border-base/70 border-e [box-shadow:-1px_0_0_0_oklch(var(--ideasui-color-surface-subtle)),4px_0_8px_-4px_rgb(0_0_0/0.08)]'
      : 'bg-surface-subtle z-20 border-border-base/70 border-s [box-shadow:1px_0_0_0_oklch(var(--ideasui-color-surface-subtle)),-4px_0_8px_-4px_rgb(0_0_0/0.08)]';
  }

  if (!meta.isEdge) {
    return 'bg-surface z-10 [box-shadow:-1px_0_0_0_oklch(var(--ideasui-color-surface)),1px_0_0_0_oklch(var(--ideasui-color-surface))]';
  }

  return meta.side === 'start'
    ? 'bg-surface z-10 border-border-base/70 border-e [box-shadow:-1px_0_0_0_oklch(var(--ideasui-color-surface)),4px_0_8px_-4px_rgb(0_0_0/0.08)]'
    : 'bg-surface z-10 border-border-base/70 border-s [box-shadow:1px_0_0_0_oklch(var(--ideasui-color-surface)),-4px_0_8px_-4px_rgb(0_0_0/0.08)]';
}

export interface FlattenedRow<TRow extends TableRowData> {
  readonly row: TRow;
  readonly rowKey: string | number;
  readonly rowIndex: number;
  readonly depth: number;
  readonly hasChildren: boolean;
}

export interface SelectionSummary {
  readonly allSelected: boolean;
  readonly someSelected: boolean;
}

export function getRowId<TRow extends TableRowData>(
  row: TRow,
  rowIndex: number,
  getRowKey?: (row: TRow, rowIndex: number) => Key,
): string | number {
  const key = getRowKey ? getRowKey(row, rowIndex) : (row.id ?? rowIndex);

  return typeof key === 'string' || typeof key === 'number' ? key : String(key);
}

function getComparableValue<TRow extends TableRowData>(
  row: TRow,
  column: string,
  columnDef?: TableColumnDef<TRow>,
): string | number {
  if (columnDef?.sortValue) {
    return columnDef.sortValue(row);
  }

  const raw = row[column];

  if (typeof raw === 'number' || typeof raw === 'string') {
    return raw;
  }

  return '';
}

export function sortRows<TRow extends TableRowData>(
  rows: readonly TRow[],
  sortDescriptor?: TableSortDescriptor,
  columns?: readonly TableColumnDef<TRow>[],
): readonly TRow[] {
  if (!sortDescriptor) {
    return rows;
  }

  const { column, direction } = sortDescriptor;
  const factor = direction === 'ascending' ? 1 : -1;
  const columnDef = columns?.find((item) => item.key === column);

  return [...rows].sort((a, b) => {
    const first = getComparableValue(a, column, columnDef);
    const second = getComparableValue(b, column, columnDef);

    if (typeof first === 'number' && typeof second === 'number') {
      return (first - second) * factor;
    }

    return String(first).localeCompare(String(second)) * factor;
  });
}

export function flattenRows<TRow extends TableRowData>(
  rows: readonly TRow[],
  expandedKeys: ReadonlySet<string | number>,
  getRowKey?: (row: TRow, rowIndex: number) => Key,
  depth = 0,
): FlattenedRow<TRow>[] {
  const result: FlattenedRow<TRow>[] = [];

  for (const [index, row] of rows.entries()) {
    const rowKey = getRowId(row, index, getRowKey);
    const children = row.children as readonly TRow[] | undefined;
    const hasChildren = Array.isArray(children) && children.length > 0;

    result.push({ row, rowKey, rowIndex: index, depth, hasChildren });

    if (hasChildren && expandedKeys.has(rowKey)) {
      result.push(...flattenRows(children, expandedKeys, getRowKey, depth + 1));
    }
  }

  return result;
}

export function getSelectionSummary<TRow extends TableRowData>(
  rows: readonly TRow[],
  selectedKeys: ReadonlySet<string | number>,
  getRowKey?: (row: TRow, rowIndex: number) => Key,
): SelectionSummary {
  if (rows.length === 0 || selectedKeys.size === 0) {
    return { allSelected: false, someSelected: false };
  }

  let selectedCount = 0;

  for (const [index, row] of rows.entries()) {
    if (selectedKeys.has(getRowId(row, index, getRowKey))) {
      selectedCount += 1;
    }
  }

  return {
    allSelected: selectedCount === rows.length,
    someSelected: selectedCount > 0 && selectedCount < rows.length,
  };
}

export function resolveCellContent<TRow extends TableRowData>(
  column: TableColumnDef<TRow>,
  row: TRow,
  rowIndex: number,
): ReactNode {
  if (column.render) {
    return column.render(row, rowIndex, column);
  }

  const value = row[column.key];

  if (typeof value === 'function') {
    return (value as unknown as (r: TRow, i: number, c: TableColumnDef<TRow>) => ReactNode)(
      row,
      rowIndex,
      column,
    );
  }

  return value as ReactNode;
}

export function startColumnResize(
  event: ReactPointerEvent<HTMLSpanElement>,
  columnKey: string,
  onResize: (columnKey: string, width: number) => void,
): void {
  event.preventDefault();
  event.stopPropagation();

  const headerCell = event.currentTarget.closest('th');

  if (!headerCell) {
    return;
  }

  const startX = event.clientX;
  const startWidth = headerCell.getBoundingClientRect().width;
  const isRtl = globalThis.getComputedStyle(headerCell).direction === 'rtl';
  let frameId = 0;
  let pendingWidth = startWidth;

  const commitWidth = (): void => {
    frameId = 0;
    onResize(columnKey, pendingWidth);
  };

  const onMove = (moveEvent: PointerEvent): void => {
    const delta = isRtl ? startX - moveEvent.clientX : moveEvent.clientX - startX;

    pendingWidth = startWidth + delta;

    if (frameId === 0) {
      frameId =
        typeof globalThis.requestAnimationFrame === 'function'
          ? globalThis.requestAnimationFrame(commitWidth)
          : (onResize(columnKey, pendingWidth), 0);
    }
  };

  const cleanup = (): void => {
    if (frameId !== 0 && typeof globalThis.cancelAnimationFrame === 'function') {
      globalThis.cancelAnimationFrame(frameId);
    }
    globalThis.removeEventListener('pointermove', onMove);
    globalThis.removeEventListener('pointerup', cleanup);
    globalThis.removeEventListener('pointercancel', cleanup);
  };

  globalThis.addEventListener('pointermove', onMove);
  globalThis.addEventListener('pointerup', cleanup);
  globalThis.addEventListener('pointercancel', cleanup);
}
