import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

export const timePicker = tv({
  slots: {
    base: ['ideasui-time-picker', 'flex flex-col gap-1.5'],
    label: [
      'ideasui-time-picker__label',
      'text-content-primary inline-flex items-center gap-1 text-sm leading-none font-medium',
    ],
    triggerWrapper: [
      'ideasui-time-picker__trigger-wrapper',
      'relative flex w-full items-center transition-[border-color,background-color,box-shadow] duration-150 motion-reduce:transition-none',
      'data-[invalid=true]:border-border-danger data-[invalid=true]:focus-within:ring-danger/20',
      'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50',
    ],
    trigger: [
      'ideasui-time-picker__trigger',
      'text-content-primary flex w-full min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 text-start outline-none',
      'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-2',
      'disabled:cursor-not-allowed',
      '[-webkit-tap-highlight-color:transparent]',
    ],
    value: [
      'ideasui-time-picker__value',
      'min-w-0 flex-1 truncate tabular-nums',
      'data-[placeholder=true]:text-content-muted',
    ],
    icon: [
      'ideasui-time-picker__icon',
      'text-content-muted inline-flex shrink-0 items-center justify-center',
    ],
    clearButton: [
      'ideasui-time-picker__clear',
      'text-content-muted hover:bg-surface-muted hover:text-content-primary inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors motion-reduce:transition-none',
      'focus-visible:outline-border-focus focus-visible:outline-2',
      '[-webkit-tap-highlight-color:transparent]',
    ],
    popover: [
      'ideasui-time-picker__popover',
      'bg-surface-overlay border-border-base text-content-primary flex max-h-[min(420px,calc(100vh-2rem))] max-w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-2xl border p-0 shadow-xl outline-none',
    ],
    panel: ['ideasui-time-picker__panel', 'flex min-w-[216px] flex-col gap-3 p-3'],
    columns: ['ideasui-time-picker__columns', 'grid auto-cols-fr grid-flow-col items-start gap-2'],
    column: [
      'ideasui-time-picker__column',
      'relative flex max-h-52 w-full min-w-14 flex-col gap-1 overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
    ],
    columnHeader: [
      'ideasui-time-picker__column-header',
      'text-content-muted pb-1.5 text-center text-[10px] font-semibold tracking-wider uppercase',
    ],
    option: [
      'ideasui-time-picker__option',
      'text-content-primary not-data-[selected=true]:hover:bg-surface-muted flex h-8 w-full shrink-0 cursor-pointer items-center justify-center rounded-lg text-xs font-medium tabular-nums transition-none',
      'data-[selected=true]:bg-primary data-[selected=true]:text-on-primary data-[selected=true]:hover:bg-primary/90 data-[selected=true]:font-semibold data-[selected=true]:shadow-xs',
      'data-[disabled=true]:text-content-muted/40 data-[disabled=true]:pointer-events-none',
      'focus-visible:outline-border-focus focus-visible:outline-2',
      '[-webkit-tap-highlight-color:transparent]',
    ],
    presets: [
      'ideasui-time-picker__presets',
      'border-border-base flex max-h-24 w-0 min-w-full flex-wrap justify-center gap-1.5 overflow-y-auto overscroll-contain border-t pt-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
    ],
    presetButton: [
      'ideasui-time-picker__preset',
      'border-border-base bg-surface-subtle/60 text-content-secondary hover:bg-surface-muted hover:text-content-primary cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-medium tabular-nums transition-colors motion-reduce:transition-none',
      'data-[active=true]:border-primary/40 data-[active=true]:bg-primary-subtle data-[active=true]:text-primary',
      'focus-visible:outline-border-focus focus-visible:outline-2',
    ],
    footer: [
      'ideasui-time-picker__footer',
      'border-border-base flex items-center justify-between gap-2 border-t pt-2.5',
    ],
    nowButton: [
      'ideasui-time-picker__now-button',
      'text-primary hover:bg-primary-subtle cursor-pointer rounded-lg px-2 py-1 text-xs font-semibold transition-colors motion-reduce:transition-none',
      'focus-visible:outline-border-focus focus-visible:outline-2',
    ],
    description: ['ideasui-time-picker__description', 'text-content-muted text-xs leading-relaxed'],
    error: ['ideasui-time-picker__error', 'text-danger text-xs leading-relaxed font-medium'],
  },
  variants: {
    variant: {
      outline: {
        base: 'ideasui-time-picker--outline',
        triggerWrapper:
          'border-border-base bg-surface hover:border-border-focus/60 focus-within:border-border-focus focus-within:ring-border-focus/20 rounded-xl border shadow-xs focus-within:ring-2',
      },
      filled: {
        base: 'ideasui-time-picker--filled',
        triggerWrapper:
          'bg-surface-subtle hover:bg-surface-muted/80 focus-within:border-border-focus focus-within:bg-surface focus-within:ring-border-focus/20 rounded-xl border border-transparent focus-within:ring-2',
      },
      flushed: {
        base: 'ideasui-time-picker--flushed',
        triggerWrapper:
          'border-border-base focus-within:border-border-focus rounded-none border-0 border-b bg-transparent px-0',
      },
      shadow: {
        base: 'ideasui-time-picker--shadow',
        triggerWrapper:
          'border-border-base bg-surface hover:border-border-focus/60 focus-within:border-border-focus focus-within:ring-border-focus/20 rounded-xl border shadow-sm focus-within:ring-2',
      },
    },
    size: {
      sm: {
        base: 'ideasui-time-picker--sm',
        trigger: 'h-8 px-2.5 text-xs',
        label: 'text-xs',
        clearButton: 'me-1 size-5',
        icon: 'size-3.5',
        panel: 'min-w-[196px] gap-2 p-2.5',
        column: 'max-h-44 min-w-12',
        option: 'h-7 text-[11px]',
        presetButton: 'px-2 py-0.5 text-[10px]',
        nowButton: 'px-1.5 py-0.5 text-[11px]',
      },
      md: {
        base: 'ideasui-time-picker--md',
        trigger: 'h-10 px-3 text-sm',
        label: 'text-sm',
        clearButton: 'me-1.5 size-6',
        icon: 'size-4',
        panel: 'min-w-[216px] gap-3 p-3',
        column: 'max-h-52 min-w-14',
        option: 'h-8 text-xs',
        presetButton: 'px-2.5 py-1 text-[11px]',
        nowButton: 'px-2 py-1 text-xs',
      },
      lg: {
        base: 'ideasui-time-picker--lg',
        trigger: 'h-12 px-4 text-base',
        label: 'text-sm',
        clearButton: 'me-2 size-7',
        icon: 'size-4.5',
        panel: 'min-w-[248px] gap-3.5 p-4',
        column: 'max-h-60 min-w-16',
        option: 'h-9.5 text-sm',
        presetButton: 'px-3 py-1.5 text-xs',
        nowButton: 'px-2.5 py-1.5 text-sm',
      },
    },
    fullWidth: {
      true: {
        base: 'w-full',
      },
      false: {
        base: 'w-fit max-w-full min-w-[180px]',
      },
    },
  },
  defaultVariants: {
    variant: 'outline',
    size: 'md',
    fullWidth: true,
  },
});

export type TimePickerVariants = VariantProps<typeof timePicker>;
