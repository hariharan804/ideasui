import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * Tailwind Variants recipe for the standalone inline `RangeCalendar` component.
 * Uses only semantic OKLCH design tokens, logical rounding for RTL, and
 * `not-data-[selected=true]:` scoping to prevent Tailwind v4 alphabetical overrides.
 */
export const rangeCalendar = tv({
  slots: {
    base: [
      'ideasui-range-calendar',
      'inline-flex max-w-full flex-col gap-3 rounded-2xl text-content-primary',
      'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-55',
    ],
    header: ['ideasui-range-calendar__header', 'relative flex items-center justify-between gap-2'],
    titles: [
      'ideasui-range-calendar__titles',
      'grid flex-1 gap-6 text-center max-sm:grid-cols-1 max-sm:gap-2',
    ],
    title: [
      'ideasui-range-calendar__title',
      'text-content-primary font-semibold tracking-tight select-none',
    ],
    navButton: [
      'ideasui-range-calendar__nav-button',
      'border-border-base bg-surface text-content-secondary hover:border-border-focus/60 hover:bg-surface-subtle hover:text-content-primary',
      'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors duration-150',
      'focus-visible:ring-border-focus/40 focus-visible:outline-none focus-visible:ring-2',
      'disabled:pointer-events-none disabled:opacity-40',
    ],
    months: ['ideasui-range-calendar__months', 'grid gap-6 max-sm:grid-cols-1'],
    month: ['ideasui-range-calendar__month', 'flex min-w-[252px] flex-col gap-1.5'],
    monthTitle: [
      'ideasui-range-calendar__month-title',
      'text-content-primary hidden text-center font-semibold tracking-tight max-sm:block',
    ],
    weekdays: ['ideasui-range-calendar__weekdays', 'grid grid-cols-7 items-center'],
    weekday: [
      'ideasui-range-calendar__weekday',
      'text-content-muted text-center font-semibold uppercase tracking-wide select-none',
    ],
    grid: ['ideasui-range-calendar__grid', 'grid grid-cols-7 gap-y-1'],
    cell: [
      'ideasui-range-calendar__cell',
      'relative flex w-full cursor-pointer items-center justify-center font-medium select-none',
      'rounded-lg transition-colors duration-100',
      'focus-visible:ring-border-focus/40 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2',
      'not-data-[selected=true]:not-data-[in-range=true]:not-data-[preview=true]:hover:bg-surface-muted',
      'not-data-[selected=true]:data-[outside=true]:text-content-muted/50',
      'not-data-[selected=true]:data-[weekend=true]:text-content-secondary',
      'not-data-[selected=true]:data-[today=true]:ring-primary/50 not-data-[selected=true]:data-[today=true]:font-semibold not-data-[selected=true]:data-[today=true]:ring-1 not-data-[selected=true]:data-[today=true]:ring-inset',
      'data-[in-range=true]:bg-primary-subtle data-[in-range=true]:text-primary data-[in-range=true]:rounded-none',
      'data-[preview=true]:bg-primary-subtle/70 data-[preview=true]:text-primary data-[preview=true]:rounded-none',
      'data-[range-start=true]:bg-primary data-[range-start=true]:text-on-primary data-[range-start=true]:rounded-s-lg data-[range-start=true]:rounded-e-none data-[range-start=true]:font-semibold',
      'data-[range-end=true]:bg-primary data-[range-end=true]:text-on-primary data-[range-end=true]:rounded-e-lg data-[range-end=true]:rounded-s-none data-[range-end=true]:font-semibold',
      'data-[range-single=true]:bg-primary data-[range-single=true]:text-on-primary data-[range-single=true]:rounded-lg data-[range-single=true]:font-semibold',
      'data-[disabled=true]:text-content-muted/35 data-[disabled=true]:pointer-events-none data-[disabled=true]:line-through',
    ],
    footer: [
      'ideasui-range-calendar__footer',
      'border-border-base flex items-center justify-between gap-2 border-t pt-2.5 text-xs',
    ],
    status: ['ideasui-range-calendar__status', 'text-content-secondary font-medium'],
    clearButton: [
      'ideasui-range-calendar__clear-button',
      'text-primary hover:text-primary/80 cursor-pointer font-semibold transition-colors',
      'focus-visible:ring-border-focus/40 rounded focus-visible:outline-none focus-visible:ring-2',
    ],
  },
  variants: {
    variant: {
      bordered: {
        base: 'border-border-base bg-surface border shadow-xs',
      },
      surface: {
        base: 'bg-surface-subtle border border-transparent',
      },
      shadow: {
        base: 'border-border-base/60 bg-surface border shadow-lg',
      },
      flat: {
        base: 'bg-transparent border border-transparent p-0',
      },
    },
    size: {
      sm: {
        base: 'p-3',
        title: 'text-xs',
        monthTitle: 'text-xs',
        navButton: 'size-7',
        weekday: 'h-6 text-[10px]',
        cell: 'h-8 text-xs',
      },
      md: {
        base: 'p-4',
        title: 'text-sm',
        monthTitle: 'text-sm',
        navButton: 'size-8',
        weekday: 'h-7 text-[11px]',
        cell: 'h-9 text-sm',
      },
      lg: {
        base: 'p-5',
        title: 'text-base',
        monthTitle: 'text-base',
        navButton: 'size-9',
        weekday: 'h-8 text-xs',
        cell: 'h-11 text-sm',
      },
    },
    fullWidth: {
      true: {
        base: 'flex w-full',
        month: 'min-w-0 flex-1',
      },
      false: {
        month: 'w-[252px]',
      },
    },
  },
  defaultVariants: {
    variant: 'bordered',
    size: 'md',
    fullWidth: false,
  },
});

export type RangeCalendarVariantProps = VariantProps<typeof rangeCalendar>;
export type RangeCalendarReturnType = ReturnType<typeof rangeCalendar>;
