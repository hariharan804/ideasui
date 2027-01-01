import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

export const datePicker = tv({
  slots: {
    base: ['ideasui-date-picker', 'flex flex-col gap-1.5'],
    label: [
      'ideasui-date-picker__label',
      'text-content-primary inline-flex items-center gap-1 text-sm leading-none font-medium',
    ],
    triggerWrapper: [
      'ideasui-date-picker__trigger-wrapper',
      'relative flex w-full items-center transition-[border-color,box-shadow,background-color] duration-150',
      'data-[invalid=true]:border-border-danger data-[invalid=true]:focus-within:ring-danger/20',
      'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50',
    ],
    trigger: [
      'ideasui-date-picker__trigger',
      'text-content-primary flex w-full min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 text-start outline-none',
      'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-2',
      'disabled:cursor-not-allowed',
      '[-webkit-tap-highlight-color:transparent]',
    ],
    value: [
      'ideasui-date-picker__value',
      'min-w-0 flex-1 truncate tabular-nums',
      'data-[placeholder=true]:text-content-muted',
    ],
    icon: [
      'ideasui-date-picker__icon',
      'text-content-muted inline-flex shrink-0 items-center justify-center',
    ],
    clearButton: [
      'ideasui-date-picker__clear',
      'text-content-muted hover:bg-surface-muted hover:text-content-primary inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors',
      'focus-visible:outline-border-focus focus-visible:outline-2',
      '[-webkit-tap-highlight-color:transparent]',
    ],
    popover: [
      'ideasui-date-picker__popover',
      'bg-surface-overlay border-border-base text-content-primary flex max-h-[min(480px,calc(100vh-2rem))] max-w-[calc(100vw-1.5rem)] flex-row overflow-hidden rounded-2xl border p-0 shadow-xl outline-none max-sm:flex-col',
    ],
    presets: [
      'ideasui-date-picker__presets',
      'border-border-base bg-surface-subtle/50 flex max-h-[340px] w-44 shrink-0 flex-col gap-1 overflow-x-hidden overflow-y-auto overscroll-contain border-e p-2.5 max-sm:max-h-none max-sm:w-full max-sm:flex-row max-sm:overflow-x-auto max-sm:overflow-y-hidden max-sm:border-e-0 max-sm:border-b',
    ],
    presetButton: [
      'ideasui-date-picker__preset',
      'text-content-secondary hover:bg-surface-muted hover:text-content-primary h-auto w-full shrink-0 cursor-pointer rounded-lg px-2.5 py-1.5 text-start text-xs leading-snug font-medium break-words whitespace-normal transition-colors max-sm:w-auto max-sm:whitespace-nowrap',
      'data-[active=true]:bg-primary-subtle data-[active=true]:text-primary',
      'focus-visible:outline-border-focus focus-visible:outline-2',
    ],
    calendar: [
      'ideasui-date-picker__calendar',
      'flex min-w-0 flex-1 flex-col gap-3 overflow-y-auto p-3.5',
    ],
    calendarHeader: [
      'ideasui-date-picker__calendar-header',
      'flex items-center justify-between gap-2',
    ],
    headerTitle: [
      'ideasui-date-picker__header-title',
      'text-content-primary hover:bg-surface-muted cursor-pointer rounded-lg px-2 py-1 text-sm font-semibold transition-colors',
      'disabled:pointer-events-none disabled:hover:bg-transparent',
      'focus-visible:outline-border-focus focus-visible:outline-2',
    ],
    navButton: [
      'ideasui-date-picker__nav-button',
      'border-border-base bg-surface text-content-secondary hover:bg-surface-muted hover:text-content-primary inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors',
      'disabled:pointer-events-none disabled:opacity-40',
      'focus-visible:outline-border-focus focus-visible:outline-2',
      '[-webkit-tap-highlight-color:transparent]',
    ],
    weekdays: ['ideasui-date-picker__weekdays', 'grid grid-cols-7 gap-1'],
    weekday: [
      'ideasui-date-picker__weekday',
      'text-content-muted flex h-7 items-center justify-center text-[11px] font-medium uppercase',
    ],
    grid: ['ideasui-date-picker__grid', 'grid grid-cols-7 gap-1'],
    monthGrid: ['ideasui-date-picker__month-grid', 'grid w-[252px] grid-cols-3 gap-1.5'],
    dayGrid: ['ideasui-date-picker__day-grid', 'grid w-[252px] grid-cols-7 gap-1'],
    cell: [
      'ideasui-date-picker__cell',
      'text-content-primary relative inline-flex size-8.5 cursor-pointer items-center justify-center rounded-lg text-xs font-medium tabular-nums transition-colors duration-150',
      'hover:bg-surface-muted',
      'data-[outside=true]:not-data-[selected=true]:text-content-muted/60',
      'data-[weekend=true]:not-data-[selected=true]:text-content-secondary',
      'data-[today=true]:not-data-[selected=true]:ring-primary/50 data-[today=true]:not-data-[selected=true]:font-semibold data-[today=true]:not-data-[selected=true]:ring-1',
      'data-[selected=true]:bg-primary data-[selected=true]:text-on-primary data-[selected=true]:hover:bg-primary/90 data-[selected=true]:font-semibold data-[selected=true]:shadow-xs data-[selected=true]:ring-0',
      'data-[disabled=true]:text-content-muted/40 data-[disabled=true]:pointer-events-none data-[disabled=true]:line-through',
      'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-1',
      '[-webkit-tap-highlight-color:transparent]',
    ],
    monthCell: [
      'ideasui-date-picker__month-cell',
      'text-content-primary hover:bg-surface-muted inline-flex h-9 cursor-pointer items-center justify-center rounded-lg text-xs font-medium tabular-nums transition-colors',
      'data-[current=true]:ring-primary/50 data-[current=true]:font-semibold data-[current=true]:ring-1',
      'data-[selected=true]:bg-primary data-[selected=true]:text-on-primary data-[selected=true]:hover:bg-primary/90',
      'data-[disabled=true]:text-content-muted/40 data-[disabled=true]:pointer-events-none',
      'focus-visible:outline-border-focus focus-visible:outline-2',
    ],
    dayTooltip: [
      'ideasui-date-picker__day-tooltip',
      'border-border-base bg-surface-subtle text-content-primary flex h-[56px] w-0 min-w-full shrink-0 items-center justify-between gap-2 overflow-y-auto rounded-xl border px-3 py-2 text-xs leading-snug',
    ],
    footer: [
      'ideasui-date-picker__footer',
      'border-border-base flex items-center justify-between gap-2 border-t pt-2.5',
    ],
    todayButton: [
      'ideasui-date-picker__today-button',
      'text-primary hover:bg-primary-subtle cursor-pointer rounded-lg px-2 py-1 text-xs font-semibold transition-colors',
      'focus-visible:outline-border-focus focus-visible:outline-2',
    ],
    description: ['ideasui-date-picker__description', 'text-content-muted text-xs leading-relaxed'],
    error: ['ideasui-date-picker__error', 'text-danger text-xs leading-relaxed font-medium'],
  },
  variants: {
    variant: {
      outline: {
        base: 'ideasui-date-picker--outline',
        triggerWrapper:
          'border-border-base bg-surface hover:border-border-focus/60 focus-within:border-border-focus focus-within:ring-border-focus/20 rounded-xl border shadow-xs focus-within:ring-2',
      },
      filled: {
        base: 'ideasui-date-picker--filled',
        triggerWrapper:
          'bg-surface-subtle hover:bg-surface-muted/80 focus-within:border-border-focus focus-within:bg-surface focus-within:ring-border-focus/20 rounded-xl border border-transparent focus-within:ring-2',
      },
      flushed: {
        base: 'ideasui-date-picker--flushed',
        triggerWrapper:
          'border-border-base focus-within:border-border-focus rounded-none border-0 border-b bg-transparent px-0',
      },
      shadow: {
        base: 'ideasui-date-picker--shadow',
        triggerWrapper:
          'border-border-base bg-surface hover:border-border-focus/60 focus-within:border-border-focus focus-within:ring-border-focus/20 rounded-xl border shadow-sm focus-within:ring-2',
      },
    },
    size: {
      sm: {
        base: 'ideasui-date-picker--sm',
        trigger: 'h-8 px-2.5 text-xs',
        label: 'text-xs',
        clearButton: 'me-1 size-5',
        icon: 'size-3.5',
        calendar: 'gap-2 p-2.5',
        headerTitle: 'px-1.5 py-0.5 text-xs',
        navButton: 'size-6',
        weekday: 'h-6 text-[10px]',
        cell: 'size-7 rounded-md text-[11px]',
        monthGrid: 'w-[212px] gap-1',
        dayGrid: 'w-[212px] gap-1',
        monthCell: 'h-7.5 text-[11px]',
        presetButton: 'px-2 py-1 text-[11px]',
        todayButton: 'px-1.5 py-0.5 text-[11px]',
      },
      md: {
        base: 'ideasui-date-picker--md',
        trigger: 'h-10 px-3 text-sm',
        label: 'text-sm',
        clearButton: 'me-1.5 size-6',
        icon: 'size-4',
        calendar: 'gap-3 p-3.5',
        headerTitle: 'px-2 py-1 text-sm',
        navButton: 'size-7',
        weekday: 'h-7 text-[11px]',
        cell: 'size-8.5 rounded-lg text-xs',
        monthGrid: 'w-[252px] gap-1.5',
        dayGrid: 'w-[252px] gap-1',
        monthCell: 'h-9 text-xs',
        presetButton: 'px-2.5 py-1.5 text-xs',
        todayButton: 'px-2 py-1 text-xs',
      },
      lg: {
        base: 'ideasui-date-picker--lg',
        trigger: 'h-12 px-4 text-base',
        label: 'text-sm',
        clearButton: 'me-2 size-7',
        icon: 'size-4.5',
        calendar: 'gap-3.5 p-4',
        headerTitle: 'px-2.5 py-1.5 text-base',
        navButton: 'size-8.5',
        weekday: 'h-8 text-xs',
        cell: 'size-10 rounded-xl text-sm',
        monthGrid: 'w-[300px] gap-2',
        dayGrid: 'w-[300px] gap-1.5',
        monthCell: 'h-11 text-sm',
        presetButton: 'px-3 py-2 text-sm',
        todayButton: 'px-2.5 py-1.5 text-sm',
      },
    },
    fullWidth: {
      true: {
        base: 'w-full',
      },
      false: {
        base: 'w-fit max-w-full min-w-[200px]',
      },
    },
  },
  defaultVariants: {
    variant: 'outline',
    size: 'md',
    fullWidth: true,
  },
});

export type DatePickerVariants = VariantProps<typeof datePicker>;
