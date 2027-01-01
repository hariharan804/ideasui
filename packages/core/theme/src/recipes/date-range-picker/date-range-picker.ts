import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * Tailwind Variants recipe for `@ideasui/date-range-picker`.
 * Matches `InputField` / `DatePicker` surface tokens, uses desktop base classes
 * with `max-sm:*` mobile overrides (immune to Fumadocs utility overrides),
 * and uses strictly semantic OKLCH tokens.
 */
export const dateRangePicker = tv({
  slots: {
    base: [
      'ideasui-date-range-picker',
      'relative flex flex-col gap-1.5',
      'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-60',
    ],
    label: [
      'ideasui-date-range-picker__label',
      'text-content-primary inline-flex items-center gap-1 text-sm font-medium',
    ],
    triggerWrapper: [
      'ideasui-date-range-picker__trigger-wrapper',
      'relative flex w-full items-center transition-[border-color,box-shadow,background-color] duration-150',
    ],
    trigger: [
      'ideasui-date-range-picker__trigger',
      'flex w-full min-w-0 flex-1 cursor-pointer items-center gap-2 text-start outline-none',
      'disabled:cursor-not-allowed',
    ],
    value: [
      'ideasui-date-range-picker__value',
      'min-w-0 flex-1 truncate text-content-primary',
      'data-[placeholder=true]:text-content-muted',
    ],
    icon: [
      'ideasui-date-range-picker__icon',
      'text-content-muted inline-flex shrink-0 items-center justify-center',
    ],
    clearButton: [
      'ideasui-date-range-picker__clear',
      'text-content-muted hover:text-content-primary me-2 inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors',
      'hover:bg-surface-muted focus-visible:ring-border-focus/40 focus-visible:outline-none focus-visible:ring-2',
    ],
    description: ['ideasui-date-range-picker__description', 'text-content-muted text-xs'],
    error: ['ideasui-date-range-picker__error', 'text-danger text-xs font-medium'],
    popover: [
      'ideasui-date-range-picker__popover',
      'border-border-base bg-surface flex max-w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-2xl border shadow-xl',
    ],
    popoverBody: ['ideasui-date-range-picker__popover-body', 'flex flex-row max-sm:flex-col'],
    presets: [
      'ideasui-date-range-picker__presets',
      'border-border-base bg-surface-subtle/60 flex max-h-[340px] w-44 shrink-0 flex-col gap-1 overflow-y-auto border-e p-2.5',
      'max-sm:max-h-none max-sm:w-full max-sm:flex-row max-sm:overflow-x-auto max-sm:overflow-y-hidden max-sm:border-e-0 max-sm:border-b',
    ],
    presetButton: [
      'ideasui-date-range-picker__preset-button',
      'text-content-secondary hover:bg-surface-muted hover:text-content-primary w-full cursor-pointer rounded-lg px-2.5 py-1.5 text-start text-xs font-medium break-words whitespace-normal transition-colors',
      'max-sm:w-auto max-sm:shrink-0 max-sm:whitespace-nowrap',
      'data-[active=true]:bg-primary-subtle data-[active=true]:text-primary data-[active=true]:font-semibold',
      'focus-visible:ring-border-focus/40 focus-visible:outline-none focus-visible:ring-2',
    ],
    calendarWrap: [
      'ideasui-date-range-picker__calendar-wrap',
      'min-w-0 flex-1 overflow-x-auto p-3',
    ],
    footer: [
      'ideasui-date-range-picker__footer',
      'border-border-base bg-surface-subtle/40 flex items-center justify-between gap-3 border-t px-4 py-2.5',
    ],
    footerSummary: [
      'ideasui-date-range-picker__footer-summary',
      'text-content-secondary truncate text-xs font-medium',
    ],
    footerActions: [
      'ideasui-date-range-picker__footer-actions',
      'flex shrink-0 items-center gap-2',
    ],
    cancelButton: [
      'ideasui-date-range-picker__cancel-button',
      'border-border-base bg-surface text-content-secondary hover:bg-surface-muted hover:text-content-primary cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors',
      'focus-visible:ring-border-focus/40 focus-visible:outline-none focus-visible:ring-2',
    ],
    applyButton: [
      'ideasui-date-range-picker__apply-button',
      'bg-primary text-on-primary hover:bg-primary/90 cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors',
      'disabled:pointer-events-none disabled:opacity-50',
      'focus-visible:ring-border-focus/40 focus-visible:outline-none focus-visible:ring-2',
    ],
  },
  variants: {
    variant: {
      outline: {
        triggerWrapper: [
          'border-border-base bg-surface rounded-xl border',
          'hover:border-border-focus/60',
          'focus-within:border-border-focus focus-within:ring-border-focus/20 focus-within:ring-2',
          'data-[invalid=true]:border-border-danger data-[invalid=true]:focus-within:ring-border-danger/20',
        ],
      },
      filled: {
        triggerWrapper: [
          'bg-surface-muted hover:bg-surface-subtle rounded-xl border border-transparent',
          'focus-within:border-border-focus focus-within:bg-surface focus-within:ring-border-focus/20 focus-within:ring-2',
          'data-[invalid=true]:border-border-danger data-[invalid=true]:focus-within:ring-border-danger/20',
        ],
      },
      shadow: {
        triggerWrapper: [
          'border-border-base/60 bg-surface rounded-xl border shadow-sm',
          'hover:border-border-focus/60',
          'focus-within:border-border-focus focus-within:ring-border-focus/20 focus-within:ring-2',
          'data-[invalid=true]:border-border-danger data-[invalid=true]:focus-within:ring-border-danger/20',
        ],
      },
      flushed: {
        triggerWrapper: [
          'border-border-base rounded-none border-b bg-transparent',
          'hover:border-border-focus/60',
          'focus-within:border-border-focus',
          'data-[invalid=true]:border-border-danger',
        ],
        trigger: 'px-0',
      },
    },
    size: {
      sm: {
        label: 'text-xs',
        trigger: 'h-8 px-2.5 text-xs',
        icon: 'size-3.5',
      },
      md: {
        label: 'text-sm',
        trigger: 'h-10 px-3 text-sm',
        icon: 'size-4',
      },
      lg: {
        label: 'text-base',
        trigger: 'h-12 px-4 text-base',
        icon: 'size-5',
      },
    },
    fullWidth: {
      true: {
        base: 'w-full',
      },
      false: {
        base: 'w-fit max-w-full',
      },
    },
  },
  defaultVariants: {
    variant: 'outline',
    size: 'md',
    fullWidth: true,
  },
});

export type DateRangePickerVariantProps = VariantProps<typeof dateRangePicker>;
export type DateRangePickerReturnType = ReturnType<typeof dateRangePicker>;
