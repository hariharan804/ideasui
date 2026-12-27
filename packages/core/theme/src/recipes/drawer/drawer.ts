import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

export const drawer = tv({
  slots: {
    overlay: ['ideasui-drawer__overlay', 'fixed inset-0 z-[70] flex overscroll-none outline-none'],
    content: [
      'ideasui-drawer__content',
      'bg-surface-overlay border-border-base text-content-primary relative flex max-h-dvh w-full flex-col shadow-2xl outline-none',
    ],
    dialog: ['ideasui-drawer__dialog', 'flex min-h-0 flex-1 flex-col outline-none'],
    header: [
      'ideasui-drawer__header',
      'border-border-base flex shrink-0 items-start justify-between gap-4 border-b px-6 py-4',
    ],
    title: [
      'ideasui-drawer__title',
      'text-content-primary text-base font-semibold leading-snug tracking-tight',
    ],
    description: [
      'ideasui-drawer__description',
      'text-content-secondary mt-1 text-sm leading-relaxed',
    ],
    body: ['ideasui-drawer__body', 'min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-5'],
    footer: [
      'ideasui-drawer__footer',
      'border-border-base flex shrink-0 flex-wrap items-center justify-end gap-2 border-t px-6 py-4',
    ],
    closeButton: [
      'ideasui-drawer__close-button',
      'text-content-secondary hover:bg-surface-muted hover:text-content-primary',
      'inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors',
      'data-[focus-visible]:outline-border-focus data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2',
      'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-2',
      '[-webkit-tap-highlight-color:transparent]',
    ],
  },
  variants: {
    placement: {
      end: {
        overlay: 'ideasui-drawer__overlay--end justify-end',
        content: 'ideasui-drawer__content--end h-dvh border-s',
      },
      start: {
        overlay: 'ideasui-drawer__overlay--start justify-start',
        content: 'ideasui-drawer__content--start h-dvh border-e',
      },
      top: {
        overlay: 'ideasui-drawer__overlay--top items-start',
        content: 'ideasui-drawer__content--top w-full border-b',
      },
      bottom: {
        overlay: 'ideasui-drawer__overlay--bottom items-end',
        content: 'ideasui-drawer__content--bottom w-full border-t',
      },
    },
    variant: {
      default: {
        overlay: 'ideasui-drawer__overlay--default',
        content: 'ideasui-drawer__content--default overflow-hidden',
      },
      floating: {
        overlay: 'ideasui-drawer__overlay--floating p-3 sm:p-4',
        content: 'ideasui-drawer__content--floating overflow-hidden rounded-2xl border shadow-2xl',
      },
      glass: {
        overlay: 'ideasui-drawer__overlay--glass',
        content: 'ideasui-drawer__content--glass bg-surface-overlay/80 backdrop-blur-xl',
      },
      flat: {
        overlay: 'ideasui-drawer__overlay--flat',
        content: 'ideasui-drawer__content--flat shadow-none',
      },
    },
    size: {
      xs: { content: 'ideasui-drawer__content--xs' },
      sm: { content: 'ideasui-drawer__content--sm' },
      md: { content: 'ideasui-drawer__content--md' },
      lg: { content: 'ideasui-drawer__content--lg' },
      xl: { content: 'ideasui-drawer__content--xl' },
      full: { content: 'ideasui-drawer__content--full' },
    },
    backdrop: {
      opaque: { overlay: 'ideasui-drawer__overlay--opaque bg-neutral/45' },
      blur: { overlay: 'ideasui-drawer__overlay--blur bg-neutral/35 backdrop-blur-sm' },
      transparent: { overlay: 'ideasui-drawer__overlay--transparent bg-transparent' },
    },
  },
  compoundVariants: [
    // Horizontal drawer widths
    { placement: ['start', 'end'], size: 'xs', class: { content: 'max-w-xs' } },
    { placement: ['start', 'end'], size: 'sm', class: { content: 'max-w-sm' } },
    { placement: ['start', 'end'], size: 'md', class: { content: 'max-w-md' } },
    { placement: ['start', 'end'], size: 'lg', class: { content: 'max-w-lg' } },
    { placement: ['start', 'end'], size: 'xl', class: { content: 'max-w-2xl' } },
    { placement: ['start', 'end'], size: 'full', class: { content: 'max-w-none' } },

    // Vertical drawer heights
    { placement: ['top', 'bottom'], size: 'xs', class: { content: 'h-[24dvh]' } },
    { placement: ['top', 'bottom'], size: 'sm', class: { content: 'h-[36dvh]' } },
    { placement: ['top', 'bottom'], size: 'md', class: { content: 'h-[50dvh]' } },
    { placement: ['top', 'bottom'], size: 'lg', class: { content: 'h-[65dvh]' } },
    { placement: ['top', 'bottom'], size: 'xl', class: { content: 'h-[80dvh]' } },
    { placement: ['top', 'bottom'], size: 'full', class: { content: 'h-dvh' } },
    // Default drawer inner-edge radius (logical, mirrors automatically in RTL)
    { placement: 'end', variant: 'default', class: { content: 'rounded-s-2xl' } },
    { placement: 'start', variant: 'default', class: { content: 'rounded-e-2xl' } },
    { placement: 'top', variant: 'default', class: { content: 'rounded-b-2xl' } },
    { placement: 'bottom', variant: 'default', class: { content: 'rounded-t-2xl' } },
    { size: 'full', variant: 'default', class: { content: 'rounded-none' } },

    // Floating drawer geometry inside padded overlay (all-side transparent gap)
    { placement: ['start', 'end'], variant: 'floating', class: { content: 'h-full max-h-full' } },
    { placement: ['top', 'bottom'], variant: 'floating', class: { content: 'max-h-full' } },
    {
      placement: ['top', 'bottom'],
      size: 'full',
      variant: 'floating',
      class: { content: 'h-full' },
    },
  ],
  defaultVariants: {
    placement: 'end',
    variant: 'default',
    size: 'md',
    backdrop: 'blur',
  },
});

export type DrawerVariants = VariantProps<typeof drawer>;
