import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

export const pagination = tv({
  slots: {
    base: 'ideasui-pagination flex w-full flex-wrap items-center gap-3',
    list: 'ideasui-pagination__list flex flex-wrap items-center gap-1',
    item: [
      'ideasui-pagination__item text-content-secondary inline-flex min-w-9 cursor-pointer items-center justify-center font-medium select-none',
      'transition-colors duration-150 outline-none [-webkit-tap-highlight-color:transparent]',
      'hover:bg-surface-muted hover:text-content-primary',
      'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-2',
      'disabled:pointer-events-none disabled:opacity-45',
    ],
    active: 'ideasui-pagination__item--active',
    control: 'ideasui-pagination__control gap-1.5',
    ellipsis:
      'ideasui-pagination__ellipsis text-content-muted inline-flex min-w-9 items-center justify-center select-none',
    info: 'ideasui-pagination__info text-content-secondary text-sm',
    meta: 'ideasui-pagination__meta flex flex-wrap items-center gap-4',
    pageSize: 'ideasui-pagination__page-size flex items-center gap-2',
    pageSizeLabel: 'ideasui-pagination__page-size-label text-content-secondary text-sm',
    pageSizeSelect: [
      'ideasui-pagination__page-size-select bg-surface border-border-base text-content-primary',
      'rounded-md border px-2 py-1 text-sm outline-none transition-colors',
      'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-2',
    ],
  },

  variants: {
    variant: {
      solid: {},
      flat: {},
      outline: { item: 'border-border-base border' },
      ghost: {},
      bordered: { item: 'border-border-base border' },
      minimal: { item: 'bg-transparent' },
      pill: { item: 'rounded-full' },
    },
    layout: {
      default: { base: 'justify-start' },
      split: { base: 'justify-between' },
      centered: { base: 'justify-center' },
    },
    color: {
      primary: { active: 'bg-primary text-on-primary hover:bg-primary/90 hover:text-on-primary' },
      secondary: {
        active: 'bg-secondary text-on-secondary hover:bg-secondary/90 hover:text-on-secondary',
      },
      tertiary: {
        active: 'bg-tertiary text-on-tertiary hover:bg-tertiary/90 hover:text-on-tertiary',
      },
      neutral: {
        active: 'bg-surface-muted text-content-primary hover:bg-surface-muted',
      },
    },
    size: {
      sm: { item: 'h-8 min-w-8 px-2 text-xs', ellipsis: 'h-8 min-w-8 text-xs' },
      md: { item: 'h-9 min-w-9 px-2.5 text-sm', ellipsis: 'h-9 min-w-9 text-sm' },
      lg: { item: 'h-10 min-w-10 px-3 text-base', ellipsis: 'h-10 min-w-10 text-base' },
    },
    radius: {
      none: { item: 'rounded-none' },
      sm: { item: 'rounded-sm' },
      md: { item: 'rounded-md' },
      lg: { item: 'rounded-lg' },
      full: { item: 'rounded-full' },
    },
    isCompact: {
      true: { list: 'gap-0' },
    },
  },

  defaultVariants: {
    variant: 'solid',
    layout: 'default',
    color: 'primary',
    size: 'md',
    radius: 'md',
    isCompact: false,
  },
});

export type PaginationVariants = VariantProps<typeof pagination>;
export type PaginationSlots = keyof ReturnType<typeof pagination>;
export type PaginationReturnType = ReturnType<typeof pagination>;
