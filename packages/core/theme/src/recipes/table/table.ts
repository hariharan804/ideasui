import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * Table recipe — semantic OKLCH tokens with enterprise framing variants, density sizes, and RTL alignment.
 */
export const table = tv({
  slots: {
    wrapper: [
      'ideasui-table__wrapper border-border-base bg-surface relative w-full overflow-x-auto outline-none',
      'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-2',
    ],
    table: 'ideasui-table text-content-primary border-collapse text-start text-sm',
    caption: 'ideasui-table__caption text-content-muted px-4 py-2.5 text-start text-xs',
    header: 'ideasui-table__header bg-surface-subtle text-content-secondary',
    body: 'ideasui-table__body divide-border-base divide-y',
    footer:
      'ideasui-table__footer bg-surface-subtle border-border-base text-content-primary border-t font-medium',
    row: 'ideasui-table__row transition-colors duration-150 motion-reduce:transition-none',
    head: [
      'ideasui-table__head text-content-secondary font-semibold whitespace-nowrap align-middle',
    ],
    cell: 'ideasui-table__cell text-content-primary align-middle',
    sortButton: [
      'ideasui-table__sort-button inline-flex w-full cursor-pointer items-center justify-between gap-2 text-start outline-none',
      'hover:text-content-primary focus-visible:outline-border-focus rounded focus-visible:outline-2 focus-visible:outline-offset-2',
    ],
    selectionCell: 'ideasui-table__selection-cell w-11 px-3 text-center align-middle',
    checkbox: 'ideasui-table__checkbox inline-flex items-center justify-center',
  },

  variants: {
    variant: {
      default: {
        wrapper: 'border',
      },
      bordered: {
        wrapper: 'border',
        head: 'border-border-base border-e last:border-e-0 border-b',
        cell: 'border-border-base border-e last:border-e-0',
      },
      striped: {
        wrapper: 'border',
        row: 'odd:bg-surface even:bg-surface-subtle/60',
      },
      minimal: {
        wrapper: 'border-0 bg-transparent',
        header: 'bg-transparent border-border-base border-b',
      },
      elevated: {
        wrapper: 'border shadow-sm',
      },
      compact: {
        wrapper: 'border',
        head: 'text-xs uppercase tracking-wide',
        cell: 'text-xs',
      },
      inset: {
        wrapper: 'bg-surface-subtle border-0 rounded-2xl p-2',
        table: 'border-separate border-spacing-0',
        header: 'bg-transparent [&_tr]:bg-transparent [&_tr:hover]:bg-transparent',
        head: [
          'bg-surface-subtle border-border-base/60 relative py-2.5 text-xs font-medium',
          'after:bg-border-base/60 after:absolute after:inset-y-2 after:end-0 after:w-px last:after:hidden',
        ],
        body: 'bg-surface divide-y divide-border-base/70',
        row: 'group bg-surface first:[&>td:first-child]:rounded-ss-xl first:[&>td:last-child]:rounded-se-xl last:[&>td:first-child]:rounded-es-xl last:[&>td:last-child]:rounded-ee-xl',
        cell: 'border-border-base/60 border-b group-last:border-b-0 first:border-s last:border-e group-first:border-t',
      },
      floating: {
        wrapper: 'border-0 bg-transparent p-0',
        table: 'border-separate border-spacing-y-2',
        header: 'bg-transparent [&_tr]:bg-transparent [&_tr:hover]:bg-transparent',
        head: 'text-content-muted py-1.5 text-xs font-medium uppercase tracking-wide',
        body: 'divide-y-0',
        row: 'bg-surface [&>td]:border-border-base/70 [&>td]:border-y [&>td:first-child]:rounded-s-xl [&>td:first-child]:border-s [&>td:last-child]:rounded-e-xl [&>td:last-child]:border-e shadow-xs',
      },
      glass: {
        wrapper:
          'bg-surface/65 border-border-base/50 rounded-2xl border shadow-sm backdrop-blur-md',
        header: 'bg-surface-subtle/50 border-border-base/50 border-b backdrop-blur-sm',
        body: 'divide-border-base/40 divide-y',
      },
      soft: {
        wrapper: 'bg-primary-subtle border-primary/20 rounded-2xl border p-2',
        table: 'border-separate border-spacing-0',
        header: 'bg-transparent [&_tr]:bg-transparent [&_tr:hover]:bg-transparent',
        head: [
          'bg-primary-subtle text-primary relative py-2.5 text-xs font-semibold',
          'after:bg-primary/25 after:absolute after:inset-y-2 after:end-0 after:w-px last:after:hidden',
        ],
        body: 'bg-surface divide-y divide-border-base/70',
        row: 'group bg-surface first:[&>td:first-child]:rounded-ss-xl first:[&>td:last-child]:rounded-se-xl last:[&>td:first-child]:rounded-es-xl last:[&>td:last-child]:rounded-ee-xl',
        cell: 'border-primary/15 border-b group-last:border-b-0 first:border-s last:border-e group-first:border-t',
      },
    },
    size: {
      sm: {
        head: 'px-3 py-2 text-xs',
        cell: 'px-3 py-2 text-xs',
      },
      md: {
        head: 'px-4 py-3 text-xs',
        cell: 'px-4 py-3 text-sm',
      },
      lg: {
        head: 'px-5 py-3.5 text-sm',
        cell: 'px-5 py-4 text-sm',
      },
    },
    radius: {
      none: { wrapper: 'rounded-none' },
      sm: { wrapper: 'rounded-sm' },
      md: { wrapper: 'rounded-md' },
      lg: { wrapper: 'rounded-xl' },
    },
    align: {
      start: { head: 'text-start', cell: 'text-start' },
      center: { head: 'text-center', cell: 'text-center' },
      end: { head: 'text-end', cell: 'text-end' },
    },
    captionSide: {
      top: { caption: 'caption-top border-border-base border-b' },
      bottom: { caption: 'caption-bottom border-border-base border-t' },
    },
    isFullWidth: {
      true: { table: 'w-full' },
      false: { table: 'w-auto' },
    },
    isHoverable: {
      true: { row: 'hover:bg-surface-muted/60' },
    },
    isStickyHeader: {
      true: {
        wrapper: 'overflow-y-auto',
        header: 'sticky top-0 z-10 backdrop-blur-sm',
      },
    },
    isSelected: {
      true: { row: 'bg-primary-subtle/60 hover:bg-primary-subtle/80' },
    },
    isHeaderHidden: {
      true: { header: 'sr-only' },
    },
  },

  defaultVariants: {
    variant: 'default',
    size: 'md',
    radius: 'lg',
    align: 'start',
    captionSide: 'bottom',
    isFullWidth: true,
    isHoverable: false,
    isStickyHeader: false,
    isSelected: false,
    isHeaderHidden: false,
  },
});

export type TableVariants = VariantProps<typeof table>;
export type TableSlots = keyof ReturnType<typeof table>;
export type TableReturnType = ReturnType<typeof table>;
