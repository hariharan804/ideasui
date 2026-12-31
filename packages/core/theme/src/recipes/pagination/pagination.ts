import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * Pagination recipe — semantic OKLCH tokens with enterprise variants, summary bar, and page-size slots.
 */
export const pagination = tv({
  slots: {
    base: 'ideasui-pagination flex w-full flex-wrap items-center gap-3',
    list: 'ideasui-pagination__list flex flex-wrap items-center',
    item: [
      'ideasui-pagination__item inline-flex cursor-pointer items-center justify-center gap-1.5 font-medium',
      'transition-colors duration-150 motion-reduce:transition-none',
      'select-none outline-none [-webkit-tap-highlight-color:transparent]',
      'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-2',
      'disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40',
    ],
    control: 'ideasui-pagination__control',
    ellipsis:
      'ideasui-pagination__ellipsis text-content-muted inline-flex items-center justify-center select-none',
    info: 'ideasui-pagination__info text-content-secondary text-sm tabular-nums',
    pageSize: 'ideasui-pagination__page-size flex items-center gap-2',
    pageSizeLabel:
      'ideasui-pagination__page-size-label text-content-secondary text-sm whitespace-nowrap',
    pageSizeSelect: [
      'ideasui-pagination__page-size-select border-border-base bg-surface text-content-primary hover:border-border-strong',
      'transition-colors duration-150 motion-reduce:transition-none',
      'focus-visible:outline-border-focus h-8 cursor-pointer appearance-none rounded-md border pr-7 pl-2.5 text-sm font-medium outline-none',
      'focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-40',
    ],
    meta: 'ideasui-pagination__meta flex flex-wrap items-center gap-4',
  },

  variants: {
    variant: {
      solid: {
        item: 'bg-surface-muted/60 text-content-primary hover:bg-surface-muted',
      },
      flat: {
        item: 'bg-transparent text-content-secondary hover:bg-surface-muted hover:text-content-primary',
      },
      outline: {
        item: 'border-border-base bg-surface text-content-primary hover:bg-surface-muted border',
      },
      ghost: {
        item: 'bg-transparent text-content-secondary hover:bg-surface-muted/70 hover:text-content-primary',
      },
      bordered: {
        item: 'border-border-base bg-surface text-content-secondary hover:border-border-strong hover:text-content-primary border',
      },
      minimal: {
        item: 'bg-transparent text-content-secondary hover:bg-surface-muted/60 hover:text-content-primary',
        control: 'bg-transparent hover:bg-transparent hover:text-content-primary',
      },
      pill: {
        list: 'border-border-base bg-surface rounded-full border p-1 shadow-sm',
        item: 'bg-transparent text-content-secondary hover:bg-surface-muted hover:text-content-primary rounded-full',
      },
    },

    layout: {
      default: {
        base: 'w-auto justify-start',
      },
      split: {
        base: 'w-full justify-between',
      },
      centered: {
        base: 'w-full justify-center',
      },
    },

    color: {
      primary: {},
      secondary: {},
      tertiary: {},
      neutral: {},
    },

    size: {
      sm: {
        item: 'h-7 min-w-7 px-2 text-xs',
        ellipsis: 'h-7 min-w-6 text-xs',
        info: 'text-xs',
        pageSizeLabel: 'text-xs',
        pageSizeSelect: 'h-7 pr-6 pl-2 text-xs',
      },
      md: {
        item: 'h-9 min-w-9 px-2.5 text-sm',
        ellipsis: 'h-9 min-w-7 text-sm',
        info: 'text-sm',
        pageSizeLabel: 'text-sm',
        pageSizeSelect: 'h-9 pr-7 pl-2.5 text-sm',
      },
      lg: {
        item: 'h-11 min-w-11 px-3 text-base',
        ellipsis: 'h-11 min-w-8 text-base',
        info: 'text-sm',
        pageSizeLabel: 'text-sm',
        pageSizeSelect: 'h-11 pr-8 pl-3 text-base',
      },
    },

    radius: {
      none: { item: 'rounded-none' },
      sm: { item: 'rounded-md' },
      md: { item: 'rounded-lg' },
      lg: { item: 'rounded-xl' },
      full: { item: 'rounded-full' },
    },

    isCompact: {
      true: {
        list: 'border-border-base divide-border-base gap-0 divide-x overflow-hidden rounded-lg border',
        item: 'rounded-none border-0',
      },
      false: {
        list: 'gap-1.5',
      },
    },

    isActive: {
      true: {},
      false: {},
    },
  },

  compoundVariants: [
    // Solid, Outline, Bordered & Pill active states
    {
      variant: ['solid', 'outline', 'bordered', 'pill'],
      color: 'primary',
      isActive: true,
      class: { item: 'bg-primary text-on-primary border-primary hover:bg-primary/90' },
    },
    {
      variant: ['solid', 'outline', 'bordered', 'pill'],
      color: 'secondary',
      isActive: true,
      class: { item: 'bg-secondary text-on-secondary border-secondary hover:bg-secondary/90' },
    },
    {
      variant: ['solid', 'outline', 'bordered', 'pill'],
      color: 'tertiary',
      isActive: true,
      class: { item: 'bg-tertiary text-on-tertiary border-tertiary hover:bg-tertiary/90' },
    },
    {
      variant: ['solid', 'outline', 'bordered', 'pill'],
      color: 'neutral',
      isActive: true,
      class: { item: 'bg-neutral text-on-neutral border-neutral hover:bg-neutral/90' },
    },
    // Flat & Ghost active states
    {
      variant: ['flat', 'ghost'],
      color: 'primary',
      isActive: true,
      class: { item: 'bg-primary-subtle text-primary hover:bg-primary-subtle' },
    },
    {
      variant: ['flat', 'ghost'],
      color: 'secondary',
      isActive: true,
      class: { item: 'bg-secondary-subtle text-secondary hover:bg-secondary-subtle' },
    },
    {
      variant: ['flat', 'ghost'],
      color: 'tertiary',
      isActive: true,
      class: { item: 'bg-tertiary-subtle text-tertiary hover:bg-tertiary-subtle' },
    },
    {
      variant: ['flat', 'ghost'],
      color: 'neutral',
      isActive: true,
      class: { item: 'bg-surface-muted text-content-primary hover:bg-surface-muted' },
    },
    // Minimal active state — crisp soft circular pill
    {
      variant: 'minimal',
      color: 'primary',
      isActive: true,
      class: {
        item: 'bg-surface-muted text-content-primary rounded-full font-semibold hover:bg-surface-muted',
      },
    },
    {
      variant: 'minimal',
      color: 'secondary',
      isActive: true,
      class: {
        item: 'bg-secondary-subtle text-secondary rounded-full font-semibold hover:bg-secondary-subtle',
      },
    },
    {
      variant: 'minimal',
      color: 'tertiary',
      isActive: true,
      class: {
        item: 'bg-tertiary-subtle text-tertiary rounded-full font-semibold hover:bg-tertiary-subtle',
      },
    },
    {
      variant: 'minimal',
      color: 'neutral',
      isActive: true,
      class: {
        item: 'bg-surface-muted text-content-primary rounded-full font-semibold hover:bg-surface-muted',
      },
    },
  ],

  defaultVariants: {
    variant: 'solid',
    layout: 'default',
    color: 'primary',
    size: 'md',
    radius: 'md',
    isCompact: false,
    isActive: false,
  },
});

export type PaginationVariants = VariantProps<typeof pagination>;
export type PaginationSlots = keyof ReturnType<typeof pagination>;
export type PaginationReturnType = ReturnType<typeof pagination>;
