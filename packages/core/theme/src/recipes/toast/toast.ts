import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

export const toast = tv({
  slots: {
    toaster: ['ideasui-toaster', 'pointer-events-none fixed inset-0 z-[100] outline-none'],
    list: [
      'ideasui-toast-list',
      'pointer-events-none fixed z-[100] m-0 flex w-[min(360px,calc(100vw-2rem))] list-none flex-col p-0 outline-none',
    ],
    toast: [
      'ideasui-toast',
      'pointer-events-auto relative flex w-full items-start gap-3 rounded-xl border p-3.5 text-start shadow-lg',
      'bg-surface-overlay border-border-base text-content-primary',
      'transition-[transform,opacity,background-color,border-color] duration-200 ease-out',
      'touch-none select-none',
    ],
    icon: [
      'ideasui-toast__icon',
      'mt-0.5 inline-flex size-4 shrink-0 items-center justify-center [&_svg]:size-4',
    ],
    content: ['ideasui-toast__content', 'flex min-w-0 flex-1 flex-col gap-0.5'],
    title: ['ideasui-toast__title', 'text-sm font-medium leading-snug'],
    description: [
      'ideasui-toast__description',
      'text-content-secondary text-xs leading-relaxed opacity-90',
    ],
    actions: ['ideasui-toast__actions', 'mt-2 flex flex-wrap items-center gap-2'],
    action: [
      'ideasui-toast__action',
      'bg-primary text-on-primary inline-flex h-7 cursor-pointer items-center justify-center rounded-md px-2.5 text-xs font-medium transition-opacity hover:opacity-90',
      'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-2',
    ],
    cancel: [
      'ideasui-toast__cancel',
      'bg-surface-muted text-content-secondary hover:text-content-primary inline-flex h-7 cursor-pointer items-center justify-center rounded-md px-2.5 text-xs font-medium transition-colors',
      'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-2',
    ],
    closeButton: [
      'ideasui-toast__close-button',
      'text-content-muted hover:bg-surface-muted hover:text-content-primary',
      'ms-auto inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors [&_svg]:size-3.5',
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
      default: { toast: 'ideasui-toast--default', icon: 'text-content-secondary' },
      success: { toast: 'ideasui-toast--success', icon: 'text-success' },
      info: { toast: 'ideasui-toast--info', icon: 'text-info' },
      warning: { toast: 'ideasui-toast--warning', icon: 'text-warning' },
      error: { toast: 'ideasui-toast--error', icon: 'text-danger' },
      loading: { toast: 'ideasui-toast--loading', icon: 'text-primary' },
    },
    richColors: {
      true: { toast: 'ideasui-toast--rich-colors' },
    },
    invert: {
      true: {
        toast:
          'ideasui-toast--invert bg-content-primary border-content-primary text-content-inverse',
        description: 'text-content-inverse/80',
        closeButton:
          'text-content-inverse/70 hover:bg-content-inverse/15 hover:text-content-inverse',
        cancel: 'bg-content-inverse/15 text-content-inverse hover:bg-content-inverse/25',
      },
    },
  },
  compoundVariants: [
    {
      richColors: true,
      type: 'success',
      class: {
        toast: 'bg-success-subtle border-success/40 text-content-primary',
        icon: 'text-success',
      },
    },
    {
      richColors: true,
      type: 'info',
      class: {
        toast: 'bg-info-subtle border-info/40 text-content-primary',
        icon: 'text-info',
      },
    },
    {
      richColors: true,
      type: 'warning',
      class: {
        toast: 'bg-warning-subtle border-warning/40 text-content-primary',
        icon: 'text-warning',
      },
    },
    {
      richColors: true,
      type: 'error',
      class: {
        toast: 'bg-danger-subtle border-danger/40 text-content-primary',
        icon: 'text-danger',
      },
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
