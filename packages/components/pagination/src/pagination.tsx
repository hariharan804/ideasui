'use client';

import type { PaginationProps } from './pagination.types';
import type { JSX } from 'react';

import { forwardRef, useMemo } from 'react';
import { pagination as paginationRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { PaginationContext } from './pagination-context';
import {
  PaginationFirst,
  PaginationLast,
  PaginationNext,
  PaginationPrevious,
} from './pagination-controls';
import {
  PaginationEllipsis,
  PaginationInfo,
  PaginationItem,
  PaginationList,
  PaginationPageSize,
} from './pagination-parts';
import { DEFAULT_PAGE_SIZE, DEFAULT_PAGE_SIZE_OPTIONS, usePagination } from './use-pagination';

function renderDefaultPaginationContent(options: {
  readonly showSummary: boolean;
  readonly showPageSize: boolean;
  readonly pageSizeLabel: string;
  readonly showEdges: boolean;
  readonly showControls: boolean;
  readonly items: ReturnType<typeof usePagination>['items'];
  readonly styles: ReturnType<typeof paginationRecipe>;
  readonly classNames?: NonNullable<PaginationProps['classNames']>;
  readonly slotProps?: NonNullable<PaginationProps['slotProps']>;
}): JSX.Element {
  const {
    showSummary,
    showPageSize,
    pageSizeLabel,
    showEdges,
    showControls,
    items,
    styles,
    classNames,
    slotProps,
  } = options;
  const hasMeta = showSummary || showPageSize;

  return (
    <>
      {hasMeta ? (
        <div
          data-slot="pagination-meta"
          {...slotProps?.meta}
          className={cn(styles.meta(), classNames?.meta, slotProps?.meta?.className)}
        >
          {showSummary ? <PaginationInfo {...slotProps?.info} /> : null}
          {showPageSize ? (
            <PaginationPageSize label={pageSizeLabel} {...slotProps?.pageSize} />
          ) : null}
        </div>
      ) : null}
      <PaginationList {...slotProps?.list}>
        {showEdges ? <PaginationFirst {...slotProps?.first} /> : null}
        {showControls ? <PaginationPrevious {...slotProps?.previous} /> : null}
        {items.map((item) =>
          item.type === 'page' && item.page !== undefined ? (
            <PaginationItem key={item.key} {...slotProps?.item} page={item.page} />
          ) : (
            <PaginationEllipsis key={item.key} {...slotProps?.ellipsis} />
          ),
        )}
        {showControls ? <PaginationNext {...slotProps?.next} /> : null}
        {showEdges ? <PaginationLast {...slotProps?.last} /> : null}
      </PaginationList>
    </>
  );
}

/**
 * Pagination navigates multi-page datasets with `totalRecords` / `pageSize` math,
 * enterprise variants, range truncation, accessible landmarks, and anchor-link routing.
 * Supports Single Component (Shorthand), Compound, and Headless (`usePagination`) APIs.
 */
const PaginationBase = forwardRef<HTMLElement, PaginationProps>((props, reference): JSX.Element => {
  const {
    total,
    totalRecords,
    page: controlledPage,
    defaultPage,
    onChange,
    pageSize: controlledPageSize,
    defaultPageSize,
    pageSizeOptions,
    onPageSizeChange,
    siblings,
    boundaries,
    showControls = true,
    showEdges = false,
    showLabels = false,
    showSummary = false,
    formatSummary,
    showPageSize = false,
    pageSizeLabel = 'Rows per page',
    isCompact = false,
    loop = false,
    isDisabled = false,
    variant = 'solid',
    layout,
    color = 'primary',
    size = 'md',
    radius = 'md',
    getHref,
    'aria-label': ariaLabel = 'Pagination',
    classNames,
    slotProps,
    className,
    children,
    ...rest
  } = props;

  const hasMeta = showSummary || showPageSize;
  const resolvedLayout = layout ?? (hasMeta ? 'split' : 'default');

  const paginationState = usePagination({
    total,
    totalRecords,
    page: controlledPage,
    initialPage: defaultPage,
    onChange,
    pageSize: controlledPageSize,
    initialPageSize: defaultPageSize ?? DEFAULT_PAGE_SIZE,
    pageSizeOptions: pageSizeOptions ?? DEFAULT_PAGE_SIZE_OPTIONS,
    onPageSizeChange,
    siblings,
    boundaries,
    loop,
    isDisabled,
  });

  const styles = useMemo(
    () => paginationRecipe({ variant, layout: resolvedLayout, color, size, radius, isCompact }),
    [variant, resolvedLayout, color, size, radius, isCompact],
  );

  const contextValue = useMemo(
    () => ({
      total: paginationState.total,
      totalRecords: paginationState.totalRecords,
      page: paginationState.activePage,
      pageSize: paginationState.pageSize,
      pageSizeOptions: paginationState.pageSizeOptions,
      startRecord: paginationState.startRecord,
      endRecord: paginationState.endRecord,
      goToPage: paginationState.setPage,
      setPageSize: paginationState.setPageSize,
      loop,
      isDisabled,
      showLabels,
      formatSummary,
      variant,
      layout: resolvedLayout,
      color,
      size,
      radius,
      isCompact,
      getHref,
      styles,
      classNames,
    }),
    [
      paginationState.total,
      paginationState.totalRecords,
      paginationState.activePage,
      paginationState.pageSize,
      paginationState.pageSizeOptions,
      paginationState.startRecord,
      paginationState.endRecord,
      paginationState.setPage,
      paginationState.setPageSize,
      loop,
      isDisabled,
      showLabels,
      formatSummary,
      variant,
      resolvedLayout,
      color,
      size,
      radius,
      isCompact,
      getHref,
      styles,
      classNames,
    ],
  );

  return (
    <PaginationContext.Provider value={contextValue}>
      <nav
        {...rest}
        ref={reference}
        aria-label={ariaLabel}
        className={cn(styles.base(), classNames?.base, className)}
        data-slot="pagination"
      >
        {children ??
          renderDefaultPaginationContent({
            showSummary,
            showPageSize,
            pageSizeLabel,
            showEdges,
            showControls,
            items: paginationState.items,
            styles,
            classNames,
            slotProps,
          })}
      </nav>
    </PaginationContext.Provider>
  );
});

PaginationBase.displayName = 'IdeasUI.Pagination';

export type PaginationComponent = typeof PaginationBase & {
  List: typeof PaginationList;
  Item: typeof PaginationItem;
  Previous: typeof PaginationPrevious;
  Next: typeof PaginationNext;
  First: typeof PaginationFirst;
  Last: typeof PaginationLast;
  Ellipsis: typeof PaginationEllipsis;
  Info: typeof PaginationInfo;
  PageSize: typeof PaginationPageSize;
};

export const Pagination = PaginationBase as PaginationComponent;

Pagination.List = PaginationList;
Pagination.Item = PaginationItem;
Pagination.Previous = PaginationPrevious;
Pagination.Next = PaginationNext;
Pagination.First = PaginationFirst;
Pagination.Last = PaginationLast;
Pagination.Ellipsis = PaginationEllipsis;
Pagination.Info = PaginationInfo;
Pagination.PageSize = PaginationPageSize;
