'use client';

import type { JSX } from 'react';

import { cn, usePagination } from '@ideasui/react';

const TOTAL_PAGES = 15;

export function CustomHook(): JSX.Element {
  const { activePage, total, items, canPrevious, canNext, previous, next, first, last, setPage } =
    usePagination({
      total: TOTAL_PAGES,
      initialPage: 5,
      siblings: 1,
      boundaries: 1,
    });

  return (
    <div className="flex flex-col items-center gap-4">
      <nav
        aria-label="Custom pagination"
        className="border-border-base bg-surface inline-flex flex-wrap items-center gap-1 rounded-full border p-1.5 shadow-sm"
      >
        <button
          aria-label="First page"
          className="text-content-secondary hover:bg-surface-muted hover:text-content-primary focus-visible:outline-border-focus inline-flex h-8 cursor-pointer items-center rounded-full px-2.5 text-xs font-medium transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-40"
          disabled={!canPrevious}
          type="button"
          onClick={first}
        >
          First
        </button>
        <button
          aria-label="Previous page"
          className="text-content-secondary hover:bg-surface-muted hover:text-content-primary focus-visible:outline-border-focus inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-sm transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-40"
          disabled={!canPrevious}
          type="button"
          onClick={previous}
        >
          ‹
        </button>

        <ul className="flex items-center gap-1">
          {items.map((item) => {
            if (item.type === 'ellipsis' || item.page === undefined) {
              return (
                <li
                  key={item.key}
                  aria-hidden="true"
                  className="text-content-muted inline-flex h-8 min-w-6 items-center justify-center text-xs select-none"
                  role="presentation"
                >
                  …
                </li>
              );
            }

            const targetPage = item.page;

            return (
              <li key={item.key}>
                <button
                  aria-current={item.isActive ? 'page' : undefined}
                  aria-label={
                    item.isActive ? `Current page, page ${targetPage}` : `Go to page ${targetPage}`
                  }
                  className={cn(
                    'focus-visible:outline-border-focus inline-flex h-8 min-w-9 cursor-pointer items-center justify-center rounded-full px-2 text-xs font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-2',
                    item.isActive
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-content-secondary hover:bg-surface-muted hover:text-content-primary',
                  )}
                  type="button"
                  onClick={() => setPage(targetPage)}
                >
                  {targetPage}
                </button>
              </li>
            );
          })}
        </ul>

        <button
          aria-label="Next page"
          className="text-content-secondary hover:bg-surface-muted hover:text-content-primary focus-visible:outline-border-focus inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-sm transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-40"
          disabled={!canNext}
          type="button"
          onClick={next}
        >
          ›
        </button>
        <button
          aria-label="Last page"
          className="text-content-secondary hover:bg-surface-muted hover:text-content-primary focus-visible:outline-border-focus inline-flex h-8 cursor-pointer items-center rounded-full px-2.5 text-xs font-medium transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-40"
          disabled={!canNext}
          type="button"
          onClick={last}
        >
          Last
        </button>
      </nav>

      <p aria-live="polite" className="text-content-secondary text-xs">
        Showing page <strong className="text-content-primary">{activePage}</strong> of {total}
      </p>
    </div>
  );
}
