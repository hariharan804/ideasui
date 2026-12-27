'use client';

import type { PaginationRangeToken } from './pagination-range';

import { useCallback, useMemo, useState } from 'react';

import { getPaginationRange } from './pagination-range';

export const DEFAULT_PAGE_SIZE = 10;
export const DEFAULT_PAGE_SIZE_OPTIONS: readonly number[] = [10, 20, 50, 100];

/** Options accepted by `usePagination`. */
export interface UsePaginationOptions {
  /** Total number of pages (1-indexed). Optional when `totalRecords` is provided. */
  readonly total?: number;
  /** Total number of records/rows. When provided, total pages is derived from `pageSize`. */
  readonly totalRecords?: number;
  /** Controlled active page (1-indexed). */
  readonly page?: number;
  /** Uncontrolled initial active page. @default 1 */
  readonly initialPage?: number;
  /** Fired when the active page changes. */
  readonly onChange?: (page: number) => void;
  /** Controlled rows/items per page. */
  readonly pageSize?: number;
  /** Uncontrolled initial rows/items per page. @default 10 */
  readonly initialPageSize?: number;
  /** Available page size options. @default [10, 20, 50, 100] */
  readonly pageSizeOptions?: readonly number[];
  /** Fired when rows/items per page changes (also resets active page to 1). */
  readonly onPageSizeChange?: (pageSize: number) => void;
  /** Number of sibling pages displayed on each side of the current page. @default 1 */
  readonly siblings?: number;
  /** Number of boundary pages displayed at the start and end. @default 1 */
  readonly boundaries?: number;
  /** Wrap around from last page to first and vice versa. @default false */
  readonly loop?: boolean;
  /** Disable all pagination navigation actions. @default false */
  readonly isDisabled?: boolean;
}

/** Enriched pagination range slot returned by `usePagination`. */
export interface UsePaginationItem {
  /** Stable slot key that prevents DOM reordering flicker when the active page centers. */
  readonly key: string;
  /** Raw token value (page number or ellipsis marker). */
  readonly token: PaginationRangeToken;
  /** Token kind for straightforward branching in custom UIs. */
  readonly type: 'page' | 'ellipsis';
  /** Numeric page value when `type === 'page'`. */
  readonly page?: number;
  /** Whether this slot represents the current active page. */
  readonly isActive: boolean;
}

/** State, derived metadata, and navigation helpers returned by `usePagination`. */
export interface UsePaginationReturn {
  /** Clamped total page count (always >= 1). */
  readonly total: number;
  /** Total record count when `totalRecords` was provided. */
  readonly totalRecords?: number;
  /** Current active page (1-indexed, clamped to `[1, total]`). */
  readonly activePage: number;
  /** Current rows/items per page (always >= 1). */
  readonly pageSize: number;
  /** Available page size options. */
  readonly pageSizeOptions: readonly number[];
  /** 1-indexed start record on the current page (`0` when `totalRecords === 0`). */
  readonly startRecord: number;
  /** 1-indexed end record on the current page (`0` when `totalRecords === 0`). */
  readonly endRecord: number;
  /** Raw page numbers and ellipsis tokens from `getPaginationRange`. */
  readonly range: PaginationRangeToken[];
  /** Range tokens with stable slot keys and active metadata for flicker-free rendering. */
  readonly items: UsePaginationItem[];
  /** Whether navigating to the previous page is currently allowed. */
  readonly canPrevious: boolean;
  /** Whether navigating to the next page is currently allowed. */
  readonly canNext: boolean;
  /** Whether the active page is page `1`. */
  readonly isFirst: boolean;
  /** Whether the active page is the last page. */
  readonly isLast: boolean;
  /** Navigate directly to a specific page (clamped to `[1, total]`). */
  readonly setPage: (page: number) => void;
  /** Update rows/items per page (resets active page to `1`). */
  readonly setPageSize: (size: number) => void;
  /** Navigate to the next page (wraps to `1` when `loop` is true). */
  readonly next: () => void;
  /** Navigate to the previous page (wraps to `total` when `loop` is true). */
  readonly previous: () => void;
  /** Jump to the first page (`1`). */
  readonly first: () => void;
  /** Jump to the last page (`total`). */
  readonly last: () => void;
}

function clampPage(page: number, total: number): number {
  return Math.min(total, Math.max(1, Math.floor(page)));
}

function clampPageSize(size: number): number {
  return Math.max(1, Math.floor(size));
}

function resolveTotalPages(
  total: number | undefined,
  totalRecords: number | undefined,
  pageSize: number,
): number {
  if (totalRecords !== undefined) {
    return Math.max(1, Math.ceil(Math.max(0, Math.floor(totalRecords)) / pageSize));
  }

  return Math.max(1, Math.floor(total ?? 1));
}

/**
 * Headless pagination hook for building custom pagination UIs with controlled/uncontrolled
 * state, `totalRecords` / `pageSize` math, range truncation, loop wrapping, and stable slot keys.
 */
export function usePagination(options: UsePaginationOptions): UsePaginationReturn {
  const {
    total,
    totalRecords,
    page: controlledPage,
    initialPage = 1,
    onChange,
    pageSize: controlledPageSize,
    initialPageSize = DEFAULT_PAGE_SIZE,
    pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
    onPageSizeChange,
    siblings = 1,
    boundaries = 1,
    loop = false,
    isDisabled = false,
  } = options;

  const [uncontrolledPageSize, setUncontrolledPageSize] = useState(() =>
    clampPageSize(initialPageSize),
  );
  const activePageSize = clampPageSize(controlledPageSize ?? uncontrolledPageSize);

  const safeTotalRecords =
    totalRecords === undefined ? undefined : Math.max(0, Math.floor(totalRecords));
  const safeTotal = resolveTotalPages(total, safeTotalRecords, activePageSize);

  const [uncontrolledPage, setUncontrolledPage] = useState(() => clampPage(initialPage, safeTotal));
  const activePage = clampPage(controlledPage ?? uncontrolledPage, safeTotal);

  const setPage = useCallback(
    (nextPage: number): void => {
      if (isDisabled) {
        return;
      }

      const clamped = clampPage(nextPage, safeTotal);

      if (controlledPage === undefined) {
        setUncontrolledPage(clamped);
      }
      onChange?.(clamped);
    },
    [isDisabled, safeTotal, controlledPage, onChange],
  );

  const setPageSize = useCallback(
    (nextSize: number): void => {
      if (isDisabled) {
        return;
      }

      const clampedSize = clampPageSize(nextSize);

      if (controlledPageSize === undefined) {
        setUncontrolledPageSize(clampedSize);
      }
      if (controlledPage === undefined) {
        setUncontrolledPage(1);
      }
      onPageSizeChange?.(clampedSize);
      if (activePage !== 1) {
        onChange?.(1);
      }
    },
    [isDisabled, activePage, controlledPageSize, controlledPage, onPageSizeChange, onChange],
  );

  const next = useCallback((): void => {
    if (activePage >= safeTotal) {
      if (loop) {
        setPage(1);
      }

      return;
    }

    setPage(activePage + 1);
  }, [activePage, safeTotal, loop, setPage]);

  const previous = useCallback((): void => {
    if (activePage <= 1) {
      if (loop) {
        setPage(safeTotal);
      }

      return;
    }

    setPage(activePage - 1);
  }, [activePage, safeTotal, loop, setPage]);

  const first = useCallback((): void => {
    setPage(1);
  }, [setPage]);

  const last = useCallback((): void => {
    setPage(safeTotal);
  }, [setPage, safeTotal]);

  const range = useMemo(
    () => getPaginationRange(safeTotal, activePage, siblings, boundaries),
    [safeTotal, activePage, siblings, boundaries],
  );

  const items = useMemo<UsePaginationItem[]>(
    () =>
      range.map((token, position) => {
        if (typeof token === 'number') {
          return {
            key: `page-slot-${position + 1}`,
            token,
            type: 'page',
            page: token,
            isActive: token === activePage,
          };
        }

        return {
          key: token,
          token,
          type: 'ellipsis',
          isActive: false,
        };
      }),
    [range, activePage],
  );

  const startRecord =
    safeTotalRecords === undefined || safeTotalRecords === 0
      ? 0
      : (activePage - 1) * activePageSize + 1;
  const endRecord =
    safeTotalRecords === undefined || safeTotalRecords === 0
      ? 0
      : Math.min(safeTotalRecords, activePage * activePageSize);

  const isFirst = activePage <= 1;
  const isLast = activePage >= safeTotal;
  const canPrevious = !isDisabled && (!isFirst || loop);
  const canNext = !isDisabled && (!isLast || loop);

  return {
    total: safeTotal,
    totalRecords: safeTotalRecords,
    activePage,
    pageSize: activePageSize,
    pageSizeOptions,
    startRecord,
    endRecord,
    range,
    items,
    canPrevious,
    canNext,
    isFirst,
    isLast,
    setPage,
    setPageSize,
    next,
    previous,
    first,
    last,
  };
}
