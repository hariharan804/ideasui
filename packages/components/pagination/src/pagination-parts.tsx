'use client';

import type {
  PaginationEllipsisProps,
  PaginationInfoProps,
  PaginationItemProps,
  PaginationListProps,
  PaginationPageSizeProps,
} from './pagination.types';
import type { JSX, MouseEvent } from 'react';

import { forwardRef, useId } from 'react';
import { pagination as paginationRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { useRequiredPaginationContext } from './pagination-context';

/** Semantic `<ul>` container for pagination items and controls. */
export const PaginationList = forwardRef<HTMLUListElement, PaginationListProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const context = useRequiredPaginationContext('PaginationList');

    return (
      <ul
        {...rest}
        ref={reference}
        className={cn(context.styles.list(), context.classNames?.list, className)}
        data-slot="pagination-list"
      >
        {children}
      </ul>
    );
  },
);

PaginationList.displayName = 'IdeasUI.PaginationList';

/** Individual page button or anchor link with `aria-current="page"` when active. */
export const PaginationItem = forwardRef<HTMLButtonElement, PaginationItemProps>(
  (
    {
      page: itemPage,
      isActive: isActiveOverride,
      href,
      className,
      children,
      onClick,
      disabled,
      ...rest
    },
    reference,
  ): JSX.Element => {
    const context = useRequiredPaginationContext('PaginationItem');
    const active = isActiveOverride ?? context.page === itemPage;
    const isDisabled = Boolean(disabled) || context.isDisabled;
    const resolvedHref = href ?? context.getHref?.(itemPage);

    const itemStyles = paginationRecipe({
      variant: context.variant,
      color: context.color,
      size: context.size,
      radius: context.radius,
      isCompact: context.isCompact,
      isActive: active,
    });

    const classes = cn(
      itemStyles.item(),
      context.classNames?.item,
      active ? context.classNames?.active : undefined,
      className,
    );

    const ariaLabel = active ? `Current page, page ${itemPage}` : `Go to page ${itemPage}`;

    if (resolvedHref !== undefined && !isDisabled) {
      return (
        <li>
          <a
            aria-current={active ? 'page' : undefined}
            aria-label={rest['aria-label'] ?? ariaLabel}
            className={classes}
            data-active={active ? 'true' : undefined}
            data-slot="pagination-item"
            href={resolvedHref}
            onClick={(event) => {
              onClick?.(event as unknown as MouseEvent<HTMLButtonElement>);
              context.goToPage(itemPage);
            }}
          >
            {children ?? itemPage}
          </a>
        </li>
      );
    }

    return (
      <li>
        <button
          {...rest}
          ref={reference}
          aria-current={active ? 'page' : undefined}
          aria-label={rest['aria-label'] ?? ariaLabel}
          className={classes}
          data-active={active ? 'true' : undefined}
          data-slot="pagination-item"
          disabled={isDisabled}
          type="button"
          onClick={(event) => {
            onClick?.(event);
            context.goToPage(itemPage);
          }}
        >
          {children ?? itemPage}
        </button>
      </li>
    );
  },
);

PaginationItem.displayName = 'IdeasUI.PaginationItem';

/** Decorative ellipsis indicator rendered for truncated page ranges. */
export const PaginationEllipsis = forwardRef<HTMLLIElement, PaginationEllipsisProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const context = useRequiredPaginationContext('PaginationEllipsis');

    return (
      <li
        {...rest}
        ref={reference}
        aria-hidden="true"
        className={cn(context.styles.ellipsis(), context.classNames?.ellipsis, className)}
        data-slot="pagination-ellipsis"
        role="presentation"
      >
        {children ?? '…'}
      </li>
    );
  },
);

PaginationEllipsis.displayName = 'IdeasUI.PaginationEllipsis';

/** Optional live-region summary text (e.g. "Showing 1-10 of 120 results" or "Page 3 of 10"). */
export const PaginationInfo = forwardRef<HTMLParagraphElement, PaginationInfoProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const context = useRequiredPaginationContext('PaginationInfo');

    let content = children;

    if (content === undefined) {
      if (context.formatSummary) {
        content = context.formatSummary({
          start: context.startRecord,
          end: context.endRecord,
          totalRecords: context.totalRecords,
          page: context.page,
          total: context.total,
          pageSize: context.pageSize,
        });
      } else if (context.totalRecords === undefined) {
        content = `Page ${context.page} of ${context.total}`;
      } else {
        content = `Showing ${context.startRecord}-${context.endRecord} of ${context.totalRecords} results`;
      }
    }

    return (
      <p
        {...rest}
        ref={reference}
        aria-live="polite"
        className={cn(context.styles.info(), context.classNames?.info, className)}
        data-slot="pagination-info"
      >
        {content}
      </p>
    );
  },
);

PaginationInfo.displayName = 'IdeasUI.PaginationInfo';

/** Accessible "Rows per page" selector control bound to Pagination context. */
export const PaginationPageSize = forwardRef<HTMLDivElement, PaginationPageSizeProps>(
  ({ label = 'Rows per page', options, className, ...rest }, reference): JSX.Element => {
    const context = useRequiredPaginationContext('PaginationPageSize');
    const selectId = useId();
    const resolvedOptions = options ?? context.pageSizeOptions;

    return (
      <div
        {...rest}
        ref={reference}
        className={cn(context.styles.pageSize(), context.classNames?.pageSize, className)}
        data-slot="pagination-page-size"
      >
        <label
          className={cn(context.styles.pageSizeLabel(), context.classNames?.pageSizeLabel)}
          data-slot="pagination-page-size-label"
          htmlFor={selectId}
        >
          {label}
        </label>
        <div className="relative inline-flex items-center">
          <select
            className={cn(context.styles.pageSizeSelect(), context.classNames?.pageSizeSelect)}
            data-slot="pagination-page-size-select"
            disabled={context.isDisabled}
            id={selectId}
            value={context.pageSize}
            onChange={(event) => {
              context.setPageSize(Number(event.target.value));
            }}
          >
            {resolvedOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <svg
            aria-hidden="true"
            className="text-content-muted pointer-events-none absolute right-2 size-3.5"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </div>
    );
  },
);

PaginationPageSize.displayName = 'IdeasUI.PaginationPageSize';
