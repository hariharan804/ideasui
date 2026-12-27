'use client';

import type {
  TableColumnDef,
  TableRowData,
  TableSelectionMode,
  TableSortDescriptor,
} from './table.types';
import type { FlattenedRow } from './table-utils';
import type { Key } from 'react';

import { useCallback, useMemo, useState } from 'react';

import { flattenRows, getRowId, sortRows } from './table-utils';

const EMPTY_KEYS: ReadonlySet<string | number> = new Set();

interface UseTableStateOptions<TRow extends TableRowData> {
  rows: readonly TRow[];
  columns?: readonly TableColumnDef<TRow>[];
  getRowKey?: (row: TRow, rowIndex: number) => Key;
  sortDescriptor?: TableSortDescriptor;
  defaultSortDescriptor?: TableSortDescriptor;
  onSortChange?: (descriptor: TableSortDescriptor) => void;
  selectionMode: TableSelectionMode;
  selectedKeys?: ReadonlySet<string | number>;
  defaultSelectedKeys?: ReadonlySet<string | number>;
  onSelectionChange?: (keys: Set<string | number>) => void;
  treeColumn?: string;
  expandedKeys?: ReadonlySet<string | number>;
  defaultExpandedKeys?: ReadonlySet<string | number>;
  onExpandedChange?: (keys: Set<string | number>) => void;
}

interface UseTableStateReturn<TRow extends TableRowData> {
  activeSort?: TableSortDescriptor;
  activeSelected: ReadonlySet<string | number>;
  activeExpanded: ReadonlySet<string | number>;
  columnWidths: Record<string, number>;
  displayedRows: readonly TRow[];
  flatRows: readonly FlattenedRow<TRow>[];
  handleSortColumn: (columnKey: string) => void;
  handleToggleRow: (rowKey: string | number) => void;
  handleToggleAll: () => void;
  handleToggleExpand: (rowKey: string | number) => void;
  handleResizeColumn: (columnKey: string, width: number) => void;
}

export function useTableState<TRow extends TableRowData>({
  rows,
  columns,
  getRowKey,
  sortDescriptor: controlledSort,
  defaultSortDescriptor,
  onSortChange,
  selectionMode,
  selectedKeys: controlledSelected,
  defaultSelectedKeys,
  onSelectionChange,
  treeColumn,
  expandedKeys: controlledExpanded,
  defaultExpandedKeys,
  onExpandedChange,
}: UseTableStateOptions<TRow>): UseTableStateReturn<TRow> {
  const [internalSort, setInternalSort] = useState<TableSortDescriptor | undefined>(
    defaultSortDescriptor,
  );
  const [internalSelected, setInternalSelected] = useState<ReadonlySet<string | number>>(
    () => defaultSelectedKeys ?? EMPTY_KEYS,
  );
  const [internalExpanded, setInternalExpanded] = useState<ReadonlySet<string | number>>(
    () => defaultExpandedKeys ?? EMPTY_KEYS,
  );
  const [columnWidths, setColumnWidths] = useState<Record<string, number>>({});

  const activeSort = controlledSort ?? internalSort;
  const activeSelected = controlledSelected ?? internalSelected;
  const activeExpanded = controlledExpanded ?? internalExpanded;

  const handleSortColumn = useCallback(
    (columnKey: string): void => {
      const nextDirection =
        activeSort?.column === columnKey && activeSort.direction === 'ascending'
          ? 'descending'
          : 'ascending';
      const nextDescriptor: TableSortDescriptor = { column: columnKey, direction: nextDirection };

      if (controlledSort === undefined) {
        setInternalSort(nextDescriptor);
      }
      onSortChange?.(nextDescriptor);
    },
    [activeSort, controlledSort, onSortChange],
  );

  const updateSelection = useCallback(
    (next: Set<string | number>): void => {
      if (controlledSelected === undefined) {
        setInternalSelected(next);
      }
      onSelectionChange?.(next);
    },
    [controlledSelected, onSelectionChange],
  );

  const handleToggleRow = useCallback(
    (rowKey: string | number): void => {
      if (selectionMode === 'single') {
        updateSelection(activeSelected.has(rowKey) ? new Set() : new Set([rowKey]));

        return;
      }

      const next = new Set(activeSelected);

      if (next.has(rowKey)) {
        next.delete(rowKey);
      } else {
        next.add(rowKey);
      }
      updateSelection(next);
    },
    [activeSelected, selectionMode, updateSelection],
  );

  const handleToggleExpand = useCallback(
    (rowKey: string | number): void => {
      const next = new Set(activeExpanded);

      if (next.has(rowKey)) {
        next.delete(rowKey);
      } else {
        next.add(rowKey);
      }

      if (controlledExpanded === undefined) {
        setInternalExpanded(next);
      }
      onExpandedChange?.(next);
    },
    [activeExpanded, controlledExpanded, onExpandedChange],
  );

  const handleResizeColumn = useCallback((columnKey: string, width: number): void => {
    setColumnWidths((prev) => ({ ...prev, [columnKey]: Math.max(80, Math.round(width)) }));
  }, []);

  const displayedRows = useMemo(
    () => sortRows(rows, activeSort, columns),
    [rows, activeSort, columns],
  );

  const flatRows = useMemo(
    () =>
      treeColumn
        ? flattenRows(displayedRows, activeExpanded, getRowKey)
        : displayedRows.map((row, rowIndex) => ({
            row,
            rowKey: getRowId(row, rowIndex, getRowKey),
            rowIndex,
            depth: 0,
            hasChildren: false,
          })),
    [displayedRows, treeColumn, activeExpanded, getRowKey],
  );

  const handleToggleAll = useCallback((): void => {
    const allKeys = displayedRows.map((row, index) => getRowId(row, index, getRowKey));
    const everySelected = allKeys.length > 0 && allKeys.every((key) => activeSelected.has(key));

    updateSelection(everySelected ? new Set() : new Set(allKeys));
  }, [activeSelected, displayedRows, getRowKey, updateSelection]);

  return {
    activeSort,
    activeSelected,
    activeExpanded,
    columnWidths,
    displayedRows,
    flatRows,
    handleSortColumn,
    handleToggleRow,
    handleToggleAll,
    handleToggleExpand,
    handleResizeColumn,
  };
}
