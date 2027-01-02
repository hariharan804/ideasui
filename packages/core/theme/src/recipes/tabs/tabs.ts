import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * Tabs recipe — maps compound Tabs slots to BEM and Tailwind CSS v4 OKLCH tokens.
 */
export const tabs = tv({
  slots: {
    base: 'ideasui-tabs flex w-full gap-4',
    list: 'ideasui-tabs__list relative inline-flex w-fit max-w-full shrink-0 items-center',
    tab: [
      'ideasui-tabs__tab relative inline-flex cursor-pointer items-center justify-center gap-2 font-medium whitespace-nowrap',
      'text-content-secondary outline-none select-none [-webkit-tap-highlight-color:transparent]',
      'transition-[color,background-color,border-color,box-shadow] duration-200 ease-decelerate motion-reduce:transition-none',
      'not-data-[selected]:hover:text-content-primary',
      'data-[focus-visible]:outline-border-focus data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
    ],
    indicator:
      'ideasui-tabs__indicator pointer-events-none absolute z-0 transition-[translate] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
    panel: 'ideasui-tabs__panel text-content-primary flex-1 outline-none',
  },

  variants: {
    orientation: {
      horizontal: {
        base: 'ideasui-tabs--horizontal flex-col',
        list: 'flex-row overflow-x-auto overflow-y-hidden',
      },
      vertical: {
        base: 'ideasui-tabs--vertical flex-row items-start',
        list: 'flex-col items-stretch',
        tab: 'justify-start',
      },
    },

    variant: {
      solid: {
        list: 'ideasui-tabs__list--solid bg-surface-muted gap-1 rounded-xl p-1',
        tab: 'rounded-lg data-[selected]:text-content-primary',
        indicator: 'inset-0 rounded-lg bg-surface shadow-xs',
      },
      underline: {
        list: 'ideasui-tabs__list--underline border-border-base gap-4',
        tab: 'rounded-none border-transparent',
      },
      bordered: {
        list: 'ideasui-tabs__list--bordered border-border-base bg-surface gap-1 rounded-xl border p-1',
        tab: 'rounded-lg',
        indicator: 'inset-0 rounded-lg',
      },
      light: {
        list: 'ideasui-tabs__list--light gap-1',
        tab: 'rounded-lg',
        indicator: 'inset-0 rounded-lg',
      },
    },

    color: {
      primary: {},
      neutral: {},
      success: {},
      warning: {},
      danger: {},
    },

    size: {
      sm: { tab: 'px-3 py-1.5 text-xs' },
      md: { tab: 'px-4 py-2 text-sm' },
      lg: { tab: 'px-5 py-2.5 text-base' },
    },

    fullWidth: {
      true: {
        list: 'flex w-full',
        tab: 'flex-1',
      },
      false: {
        list: 'w-fit max-w-full',
      },
    },
  },

  compoundVariants: [
    // Underline orientation borders
    {
      variant: 'underline',
      orientation: 'horizontal',
      class: {
        list: 'flex w-full shadow-[inset_0_-1px_0_0_oklch(var(--ideasui-color-border-base))]',
        tab: 'pb-2.5',
        indicator: 'inset-x-0 bottom-0 h-[2px]',
      },
    },
    {
      variant: 'underline',
      orientation: 'vertical',
      class: {
        list: 'border-r pr-0',
        tab: 'pr-4',
        indicator: 'inset-y-0 inset-e-0 w-[2px]',
      },
    },

    // Underline selected colors
    {
      variant: 'underline',
      color: 'primary',
      class: { tab: 'data-[selected]:text-primary', indicator: 'bg-primary' },
    },
    {
      variant: 'underline',
      color: 'neutral',
      class: { tab: 'data-[selected]:text-content-primary', indicator: 'bg-border-strong' },
    },
    {
      variant: 'underline',
      color: 'success',
      class: { tab: 'data-[selected]:text-success', indicator: 'bg-success' },
    },
    {
      variant: 'underline',
      color: 'warning',
      class: { tab: 'data-[selected]:text-warning', indicator: 'bg-warning' },
    },
    {
      variant: 'underline',
      color: 'danger',
      class: { tab: 'data-[selected]:text-danger', indicator: 'bg-danger' },
    },

    // Bordered selected colors
    {
      variant: 'bordered',
      color: 'primary',
      class: { tab: 'data-[selected]:text-on-primary', indicator: 'bg-primary' },
    },
    {
      variant: 'bordered',
      color: 'neutral',
      class: { tab: 'data-[selected]:text-on-neutral', indicator: 'bg-neutral' },
    },
    {
      variant: 'bordered',
      color: 'success',
      class: { tab: 'data-[selected]:text-on-success', indicator: 'bg-success' },
    },
    {
      variant: 'bordered',
      color: 'warning',
      class: { tab: 'data-[selected]:text-on-warning', indicator: 'bg-warning' },
    },
    {
      variant: 'bordered',
      color: 'danger',
      class: { tab: 'data-[selected]:text-on-danger', indicator: 'bg-danger' },
    },

    // Light selected colors
    {
      variant: 'light',
      color: 'primary',
      class: { tab: 'data-[selected]:text-primary', indicator: 'bg-primary-subtle' },
    },
    {
      variant: 'light',
      color: 'neutral',
      class: { tab: 'data-[selected]:text-content-primary', indicator: 'bg-surface-muted' },
    },
    {
      variant: 'light',
      color: 'success',
      class: { tab: 'data-[selected]:text-success', indicator: 'bg-success-subtle' },
    },
    {
      variant: 'light',
      color: 'warning',
      class: { tab: 'data-[selected]:text-warning', indicator: 'bg-warning-subtle' },
    },
    {
      variant: 'light',
      color: 'danger',
      class: { tab: 'data-[selected]:text-danger', indicator: 'bg-danger-subtle' },
    },
  ],

  defaultVariants: {
    variant: 'solid',
    color: 'primary',
    size: 'md',
    orientation: 'horizontal',
    fullWidth: false,
  },
});

export type TabsVariants = VariantProps<typeof tabs>;
export type TabsSlots = keyof ReturnType<typeof tabs>;
export type TabsReturnType = ReturnType<typeof tabs>;
