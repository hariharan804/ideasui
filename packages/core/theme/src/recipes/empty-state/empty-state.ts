import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

export const emptyState = tv({
  slots: {
    base: ['ideasui-empty-state', 'flex w-full flex-col'],
    media: ['ideasui-empty-state__media', 'inline-flex shrink-0 items-center justify-center'],
    header: ['ideasui-empty-state__header', 'flex flex-col gap-1.5'],
    title: ['ideasui-empty-state__title', 'text-content-primary font-semibold tracking-tight'],
    description: ['ideasui-empty-state__description', 'text-content-secondary leading-relaxed'],
    actions: ['ideasui-empty-state__actions', 'flex flex-wrap items-center gap-2'],
  },
  variants: {
    variant: {
      default: { base: 'ideasui-empty-state--default' },
      bordered: {
        base: 'ideasui-empty-state--bordered border-border-base rounded-2xl border border-dashed bg-transparent',
      },
      surface: {
        base: 'ideasui-empty-state--surface border-border-base bg-surface-subtle rounded-2xl border',
      },
      minimal: { base: 'ideasui-empty-state--minimal bg-transparent' },
    },
    size: {
      sm: {
        base: 'ideasui-empty-state--sm gap-3 px-4 py-6',
        header: 'max-w-xs gap-1',
        title: 'text-sm',
        description: 'text-xs',
      },
      md: {
        base: 'ideasui-empty-state--md gap-4 px-6 py-10',
        header: 'max-w-sm gap-1.5',
        title: 'text-base',
        description: 'text-sm',
      },
      lg: {
        base: 'ideasui-empty-state--lg gap-5 px-8 py-14',
        header: 'max-w-md gap-2',
        title: 'text-lg',
        description: 'text-sm',
      },
    },
    align: {
      center: {
        base: 'ideasui-empty-state--align-center items-center text-center',
        header: 'items-center text-center',
        actions: 'justify-center',
      },
      start: {
        base: 'ideasui-empty-state--align-start items-start text-start',
        header: 'items-start text-start',
        actions: 'justify-start',
      },
    },
    mediaVariant: {
      default: {
        media: 'ideasui-empty-state__media--default text-content-muted',
      },
      icon: {
        media:
          'ideasui-empty-state__media--icon bg-surface-muted text-content-primary size-12 rounded-2xl [&_svg]:size-5',
      },
      outline: {
        media:
          'ideasui-empty-state__media--outline border-border-base bg-surface text-content-primary size-12 rounded-2xl border shadow-xs [&_svg]:size-5',
      },
    },
  },
  compoundVariants: [
    { size: 'sm', mediaVariant: 'icon', class: { media: 'size-10 rounded-xl [&_svg]:size-4' } },
    { size: 'sm', mediaVariant: 'outline', class: { media: 'size-10 rounded-xl [&_svg]:size-4' } },
    { size: 'lg', mediaVariant: 'icon', class: { media: 'size-14 rounded-2xl [&_svg]:size-6' } },
    { size: 'lg', mediaVariant: 'outline', class: { media: 'size-14 rounded-2xl [&_svg]:size-6' } },
  ],
  defaultVariants: {
    variant: 'default',
    size: 'md',
    align: 'center',
    mediaVariant: 'icon',
  },
});

export type EmptyStateVariants = VariantProps<typeof emptyState>;
