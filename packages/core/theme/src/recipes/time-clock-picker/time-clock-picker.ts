import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * Tailwind Variants recipe for `@ideasui/time-clock-picker` (trigger + popover wrapper).
 * Matches `InputField` / `DatePicker` / `DateRangePicker` surface tokens.
 */
export const timeClockPicker = tv({
  slots: {
    base: [
      'ideasui-time-clock-picker',
      'relative flex flex-col gap-1.5',
      'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-60',
    ],
    label: [
      'ideasui-time-clock-picker__label',
      'text-content-primary inline-flex items-center gap-1 text-sm font-medium',
    ],
    triggerWrapper: [
      'ideasui-time-clock-picker__trigger-wrapper',
      'relative flex w-full items-center transition-[border-color,background-color,box-shadow] duration-150 motion-reduce:transition-none',
    ],
    trigger: [
      'ideasui-time-clock-picker__trigger',
      'flex w-full min-w-0 flex-1 cursor-pointer items-center gap-2 text-start outline-none',
      'disabled:cursor-not-allowed',
    ],
    value: [
      'ideasui-time-clock-picker__value',
      'text-content-primary min-w-0 flex-1 truncate tabular-nums',
      'data-[placeholder=true]:text-content-muted',
    ],
    icon: [
      'ideasui-time-clock-picker__icon',
      'text-content-muted inline-flex shrink-0 items-center justify-center',
    ],
    clearButton: [
      'ideasui-time-clock-picker__clear',
      'text-content-muted hover:text-content-primary me-2 inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors motion-reduce:transition-none',
      'hover:bg-surface-muted focus-visible:ring-border-focus/40 focus-visible:outline-none focus-visible:ring-2',
    ],
    description: ['ideasui-time-clock-picker__description', 'text-content-muted text-xs'],
    error: ['ideasui-time-clock-picker__error', 'text-danger text-xs font-medium'],
    popover: [
      'ideasui-time-clock-picker__popover',
      'border-border-base bg-surface flex max-w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-2xl border shadow-xl',
    ],
    clockWrap: ['ideasui-time-clock-picker__clock-wrap', 'flex items-center justify-center p-4'],
    footer: [
      'ideasui-time-clock-picker__footer',
      'border-border-base bg-surface-subtle/40 flex items-center justify-between gap-3 border-t px-4 py-2.5',
    ],
    footerActions: [
      'ideasui-time-clock-picker__footer-actions',
      'ms-auto flex shrink-0 items-center gap-2',
    ],
    cancelButton: [
      'ideasui-time-clock-picker__cancel-button',
      'border-border-base bg-surface text-content-secondary hover:bg-surface-muted hover:text-content-primary cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors motion-reduce:transition-none',
      'focus-visible:ring-border-focus/40 focus-visible:outline-none focus-visible:ring-2',
    ],
    applyButton: [
      'ideasui-time-clock-picker__apply-button',
      'bg-primary text-on-primary hover:bg-primary/90 cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors motion-reduce:transition-none',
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

export type TimeClockPickerVariantProps = VariantProps<typeof timeClockPicker>;
export type TimeClockPickerReturnType = ReturnType<typeof timeClockPicker>;
