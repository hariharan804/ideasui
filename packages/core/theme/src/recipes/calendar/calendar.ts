import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

export const calendar = tv({
  slots: {
    base: [
      'ideasui-calendar',
      'text-content-primary inline-flex flex-col gap-3 rounded-2xl p-3.5 transition-colors',
      'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50',
    ],
    header: ['ideasui-calendar__header', 'flex items-center justify-between gap-2'],
    navButton: [
      'ideasui-calendar__nav-button',
      'border-border-base bg-surface text-content-secondary hover:bg-surface-muted hover:text-content-primary inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors',
      'disabled:pointer-events-none disabled:opacity-40',
      'focus-visible:outline-border-focus focus-visible:outline-2',
      '[-webkit-tap-highlight-color:transparent]',
    ],
    title: [
      'ideasui-calendar__title',
      'text-content-primary hover:bg-surface-muted cursor-pointer rounded-lg px-2 py-1 text-sm font-semibold transition-colors',
      'disabled:pointer-events-none disabled:hover:bg-transparent',
      'focus-visible:outline-border-focus focus-visible:outline-2',
    ],
    weekdays: ['ideasui-calendar__weekdays', 'grid grid-cols-7 gap-1'],
    weekday: [
      'ideasui-calendar__weekday',
      'text-content-muted flex h-7 items-center justify-center text-[11px] font-medium uppercase',
    ],
    grid: ['ideasui-calendar__grid', 'grid grid-cols-7 gap-1'],
    weekRow: ['ideasui-calendar__week-row', 'grid items-center gap-1'],
    weekNumber: [
      'ideasui-calendar__week-number',
      'text-content-muted/70 flex h-8.5 w-6 items-center justify-center text-[10px] font-medium tabular-nums select-none',
    ],
    periodGrid: ['ideasui-calendar__period-grid', 'grid w-[252px] grid-cols-3 gap-1.5'],
    cell: [
      'ideasui-calendar__cell',
      'text-content-primary relative inline-flex size-8.5 cursor-pointer items-center justify-center rounded-lg text-xs font-medium tabular-nums transition-colors duration-100',
      'not-data-[selected=true]:hover:bg-surface-muted',
      'data-[outside=true]:not-data-[selected=true]:text-content-muted/60',
      'data-[weekend=true]:not-data-[selected=true]:text-content-secondary',
      'data-[today=true]:not-data-[selected=true]:ring-primary/50 data-[today=true]:not-data-[selected=true]:font-semibold data-[today=true]:not-data-[selected=true]:ring-1',
      'data-[selected=true]:bg-primary data-[selected=true]:text-on-primary data-[selected=true]:hover:bg-primary/90 data-[selected=true]:font-semibold data-[selected=true]:shadow-xs data-[selected=true]:ring-0',
      'data-[disabled=true]:text-content-muted/40 data-[disabled=true]:pointer-events-none data-[disabled=true]:line-through',
      'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-1',
      '[-webkit-tap-highlight-color:transparent]',
    ],
    periodCell: [
      'ideasui-calendar__period-cell',
      'text-content-primary not-data-[selected=true]:hover:bg-surface-muted inline-flex h-9 cursor-pointer items-center justify-center rounded-lg text-xs font-medium tabular-nums transition-colors',
      'data-[current=true]:not-data-[selected=true]:ring-primary/50 data-[current=true]:not-data-[selected=true]:font-semibold data-[current=true]:not-data-[selected=true]:ring-1',
      'data-[selected=true]:bg-primary data-[selected=true]:text-on-primary data-[selected=true]:hover:bg-primary/90',
      'data-[disabled=true]:text-content-muted/40 data-[disabled=true]:pointer-events-none',
      'focus-visible:outline-border-focus focus-visible:outline-2',
    ],
    eventBar: [
      'ideasui-calendar__event-bar',
      'border-border-base bg-surface-subtle text-content-primary flex h-[56px] w-0 min-w-full shrink-0 items-center justify-between gap-2 overflow-y-auto rounded-xl border px-3 py-2 text-xs leading-snug',
    ],
    footer: [
      'ideasui-calendar__footer',
      'border-border-base flex items-center justify-between gap-2 border-t pt-2.5',
    ],
    todayButton: [
      'ideasui-calendar__today-button',
      'text-primary hover:bg-primary-subtle cursor-pointer rounded-lg px-2 py-1 text-xs font-semibold transition-colors',
      'focus-visible:outline-border-focus focus-visible:outline-2',
    ],
    viewTabs: [
      'ideasui-calendar__view-tabs',
      'bg-surface-subtle inline-flex items-center gap-0.5 rounded-lg p-0.5',
    ],
    viewTab: [
      'ideasui-calendar__view-tab',
      'text-content-secondary hover:text-content-primary cursor-pointer rounded-md px-2 py-1 text-[11px] font-medium transition-colors',
      'data-[active=true]:bg-surface data-[active=true]:text-content-primary data-[active=true]:shadow-xs',
      'focus-visible:outline-border-focus focus-visible:outline-2',
    ],
  },
  variants: {
    variant: {
      bordered: {
        base: 'ideasui-calendar--bordered border-border-base bg-surface border shadow-xs',
      },
      surface: {
        base: 'ideasui-calendar--surface bg-surface-subtle/70 border border-transparent',
      },
      shadow: {
        base: 'ideasui-calendar--shadow border-border-base bg-surface border shadow-md',
      },
      flat: {
        base: 'ideasui-calendar--flat border-0 bg-transparent p-0',
      },
    },
    size: {
      sm: {
        base: 'ideasui-calendar--sm gap-2 p-2.5',
        header: 'gap-1.5',
        navButton: 'size-6',
        title: 'px-1.5 py-0.5 text-xs',
        weekday: 'h-6 text-[10px]',
        cell: 'size-7 rounded-md text-[11px]',
        weekNumber: 'h-7 w-5 text-[9px]',
        periodGrid: 'w-[212px] gap-1',
        periodCell: 'h-7.5 text-[11px]',
        todayButton: 'px-1.5 py-0.5 text-[11px]',
      },
      md: {
        base: 'ideasui-calendar--md gap-3 p-3.5',
        header: 'gap-2',
        navButton: 'size-7',
        title: 'px-2 py-1 text-sm',
        weekday: 'h-7 text-[11px]',
        cell: 'size-8.5 rounded-lg text-xs',
        weekNumber: 'h-8.5 w-6 text-[10px]',
        periodGrid: 'w-[252px] gap-1.5',
        periodCell: 'h-9 text-xs',
        todayButton: 'px-2 py-1 text-xs',
      },
      lg: {
        base: 'ideasui-calendar--lg gap-3.5 p-4',
        header: 'gap-2.5',
        navButton: 'size-8.5',
        title: 'px-2.5 py-1.5 text-base',
        weekday: 'h-8 text-xs',
        cell: 'size-10 rounded-xl text-sm',
        weekNumber: 'h-10 w-7 text-[11px]',
        periodGrid: 'w-[300px] gap-2',
        periodCell: 'h-11 text-sm',
        todayButton: 'px-2.5 py-1.5 text-sm',
      },
    },
    fullWidth: {
      true: {
        base: 'flex w-full',
        cell: 'h-10 w-full',
        periodGrid: 'w-full',
      },
      false: {
        base: 'inline-flex w-fit max-w-full',
      },
    },
  },
  defaultVariants: {
    variant: 'bordered',
    size: 'md',
    fullWidth: false,
  },
});

export type CalendarVariants = VariantProps<typeof calendar>;
