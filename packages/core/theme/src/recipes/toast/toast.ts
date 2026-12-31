import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

export const toast = tv({
  slots: {
    toaster: ['ideasui-toaster', 'pointer-events-none fixed inset-0 z-[100] outline-none'],
    list: [
      'ideasui-toast-list',
      'pointer-events-none fixed z-[100] m-0 flex w-[min(376px,calc(100vw-2rem))] list-none flex-col p-0 outline-none',
    ],
    toast: [
      'ideasui-toast',
      'pointer-events-auto relative flex w-full items-start gap-3 rounded-2xl border px-4 py-3.5 text-start',
      'bg-surface-overlay border-border-base/80 text-content-primary',
      'touch-none select-none',
    ],
    icon: [
      'ideasui-toast__icon',
      'inline-flex size-7 shrink-0 items-center justify-center rounded-full [&_svg]:size-3.5',
    ],
    content: ['ideasui-toast__content', 'flex min-w-0 flex-1 flex-col gap-0.5'],
    title: [
      'ideasui-toast__title',
      'text-[13.5px] leading-snug font-semibold tracking-[-0.015em]',
    ],
    description: [
      'ideasui-toast__description',
      'text-content-secondary text-[12.5px] leading-relaxed',
    ],
    actions: ['ideasui-toast__actions', 'mt-2.5 flex flex-wrap items-center gap-2'],
    action: [
      'ideasui-toast__action',
      'bg-primary text-on-primary hover:bg-primary/90 inline-flex h-7.5 cursor-pointer items-center justify-center rounded-full px-3.5 text-xs font-semibold transition-[background-color,transform] duration-150 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100',
      'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-2',
    ],
    cancel: [
      'ideasui-toast__cancel',
      'bg-surface border-border-base/80 text-content-primary hover:border-border-strong inline-flex h-7.5 cursor-pointer items-center justify-center rounded-full border px-3.5 text-xs font-medium transition-[border-color,color,background-color,transform] duration-150 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100',
      'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-2',
    ],
    closeButton: [
      'ideasui-toast__close-button',
      'text-content-muted hover:bg-surface-muted/80 hover:text-content-primary',
      'ms-auto inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full transition-[background-color,color,transform] duration-150 active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100 [&_svg]:size-3.5',
      'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-2',
    ],
  },
  variants: {
    position: {
      'top-left': { list: 'ideasui-toaster--top-left items-start' },
      'top-center': { list: 'ideasui-toaster--top-center left-1/2 -translate-x-1/2 items-center' },
      'top-right': { list: 'ideasui-toaster--top-right items-end' },
      'bottom-left': { list: 'ideasui-toaster--bottom-left items-start' },
      'bottom-center': {
        list: 'ideasui-toaster--bottom-center left-1/2 -translate-x-1/2 items-center',
      },
      'bottom-right': { list: 'ideasui-toaster--bottom-right items-end' },
    },
    type: {
      default: {
        toast: 'ideasui-toast--default',
        icon: 'bg-surface-muted text-content-secondary',
      },
      success: { toast: 'ideasui-toast--success', icon: 'bg-success-subtle text-success' },
      info: { toast: 'ideasui-toast--info', icon: 'bg-info-subtle text-info' },
      warning: { toast: 'ideasui-toast--warning', icon: 'bg-warning-subtle text-warning' },
      error: { toast: 'ideasui-toast--error', icon: 'bg-danger-subtle text-danger' },
      loading: { toast: 'ideasui-toast--loading', icon: 'bg-primary-subtle text-primary' },
    },
    richColors: {
      true: { toast: 'ideasui-toast--rich-colors' },
    },
    invert: {
      true: {
        toast:
          'ideasui-toast--invert bg-content-primary border-content-primary text-content-inverse',
        icon: 'bg-content-inverse/12 text-content-inverse',
        description: 'text-content-inverse/75',
        closeButton:
          'text-content-inverse/65 hover:bg-content-inverse/15 hover:text-content-inverse',
        cancel:
          'bg-content-inverse/10 border-content-inverse/20 text-content-inverse hover:bg-content-inverse/18',
      },
    },
  },
  compoundVariants: [
    {
      richColors: true,
      type: 'success',
      class: {
        toast: 'bg-success-subtle/90 border-success/25 text-content-primary',
        icon: 'bg-success/12 text-success',
      },
    },
    {
      richColors: true,
      type: 'info',
      class: {
        toast: 'bg-info-subtle/90 border-info/25 text-content-primary',
        icon: 'bg-info/12 text-info',
      },
    },
    {
      richColors: true,
      type: 'warning',
      class: {
        toast: 'bg-warning-subtle/90 border-warning/25 text-content-primary',
        icon: 'bg-warning/12 text-warning',
      },
    },
    {
      richColors: true,
      type: 'error',
      class: {
        toast: 'bg-danger-subtle/90 border-danger/25 text-content-primary',
        icon: 'bg-danger/12 text-danger',
      },
    },
    {
      invert: true,
      type: 'success',
      class: { icon: 'bg-success/20 text-success' },
    },
    {
      invert: true,
      type: 'info',
      class: { icon: 'bg-info/20 text-info' },
    },
    {
      invert: true,
      type: 'warning',
      class: { icon: 'bg-warning/20 text-warning' },
    },
    {
      invert: true,
      type: 'error',
      class: { icon: 'bg-danger/20 text-danger' },
    },
    {
      invert: true,
      type: 'loading',
      class: { icon: 'bg-primary/20 text-primary' },
    },
  ],
  defaultVariants: {
    position: 'bottom-right',
    type: 'default',
    richColors: false,
    invert: false,
  },
});

export type ToastVariants = VariantProps<typeof toast>;
