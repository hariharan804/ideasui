'use client';

import type { PaginationControlProps } from './pagination.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useRequiredPaginationContext } from './pagination-context';

function ChevronIcon({ direction }: { readonly direction: 'left' | 'right' }): JSX.Element {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <path d={direction === 'left' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'} />
    </svg>
  );
}

function DoubleChevronIcon({ direction }: { readonly direction: 'left' | 'right' }): JSX.Element {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      {direction === 'left' ? (
        <>
          <path d="m11 17-5-5 5-5" />
          <path d="m18 17-5-5 5-5" />
        </>
      ) : (
        <>
          <path d="m6 17 5-5-5-5" />
          <path d="m13 17 5-5-5-5" />
        </>
      )}
    </svg>
  );
}

/** Navigates to the previous page. */
export const PaginationPrevious = forwardRef<HTMLButtonElement, PaginationControlProps>(
  (
    { 'aria-label': ariaLabel = 'Previous page', className, children, disabled, onClick, ...rest },
    reference,
  ): JSX.Element => {
    const context = useRequiredPaginationContext('PaginationPrevious');
    const isDisabled =
      Boolean(disabled) || context.isDisabled || (!context.loop && context.page <= 1);

    const handleClick = (): void => {
      const next = context.page <= 1 && context.loop ? context.total : context.page - 1;

      context.goToPage(next);
    };

    return (
      <li>
        <button
          {...rest}
          ref={reference}
          aria-label={ariaLabel}
          className={cn(
            context.styles.item(),
            context.styles.control(),
            context.classNames?.control,
            className,
          )}
          data-slot="pagination-previous"
          disabled={isDisabled}
          type="button"
          onClick={(event) => {
            onClick?.(event);
            handleClick();
          }}
        >
          {children ?? (
            <>
              <ChevronIcon direction="left" />
              {context.showLabels ? <span>Previous</span> : null}
            </>
          )}
        </button>
      </li>
    );
  },
);

PaginationPrevious.displayName = 'IdeasUI.PaginationPrevious';

/** Navigates to the next page. */
export const PaginationNext = forwardRef<HTMLButtonElement, PaginationControlProps>(
  (
    { 'aria-label': ariaLabel = 'Next page', className, children, disabled, onClick, ...rest },
    reference,
  ): JSX.Element => {
    const context = useRequiredPaginationContext('PaginationNext');
    const isDisabled =
      Boolean(disabled) || context.isDisabled || (!context.loop && context.page >= context.total);

    const handleClick = (): void => {
      const next = context.page >= context.total && context.loop ? 1 : context.page + 1;

      context.goToPage(next);
    };

    return (
      <li>
        <button
          {...rest}
          ref={reference}
          aria-label={ariaLabel}
          className={cn(
            context.styles.item(),
            context.styles.control(),
            context.classNames?.control,
            className,
          )}
          data-slot="pagination-next"
          disabled={isDisabled}
          type="button"
          onClick={(event) => {
            onClick?.(event);
            handleClick();
          }}
        >
          {children ?? (
            <>
              {context.showLabels ? <span>Next</span> : null}
              <ChevronIcon direction="right" />
            </>
          )}
        </button>
      </li>
    );
  },
);

PaginationNext.displayName = 'IdeasUI.PaginationNext';

/** Jumps directly to page 1. */
export const PaginationFirst = forwardRef<HTMLButtonElement, PaginationControlProps>(
  (
    { 'aria-label': ariaLabel = 'First page', className, children, disabled, onClick, ...rest },
    reference,
  ): JSX.Element => {
    const context = useRequiredPaginationContext('PaginationFirst');
    const isDisabled = Boolean(disabled) || context.isDisabled || context.page <= 1;

    return (
      <li>
        <button
          {...rest}
          ref={reference}
          aria-label={ariaLabel}
          className={cn(
            context.styles.item(),
            context.styles.control(),
            context.classNames?.control,
            className,
          )}
          data-slot="pagination-first"
          disabled={isDisabled}
          type="button"
          onClick={(event) => {
            onClick?.(event);
            context.goToPage(1);
          }}
        >
          {children ?? <DoubleChevronIcon direction="left" />}
        </button>
      </li>
    );
  },
);

PaginationFirst.displayName = 'IdeasUI.PaginationFirst';

/** Jumps directly to the last page. */
export const PaginationLast = forwardRef<HTMLButtonElement, PaginationControlProps>(
  (
    { 'aria-label': ariaLabel = 'Last page', className, children, disabled, onClick, ...rest },
    reference,
  ): JSX.Element => {
    const context = useRequiredPaginationContext('PaginationLast');
    const isDisabled = Boolean(disabled) || context.isDisabled || context.page >= context.total;

    return (
      <li>
        <button
          {...rest}
          ref={reference}
          aria-label={ariaLabel}
          className={cn(
            context.styles.item(),
            context.styles.control(),
            context.classNames?.control,
            className,
          )}
          data-slot="pagination-last"
          disabled={isDisabled}
          type="button"
          onClick={(event) => {
            onClick?.(event);
            context.goToPage(context.total);
          }}
        >
          {children ?? <DoubleChevronIcon direction="right" />}
        </button>
      </li>
    );
  },
);

PaginationLast.displayName = 'IdeasUI.PaginationLast';
