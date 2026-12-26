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
      'not-data-[selected]:hover:text-content-primary',
      'data-[focus-visible]:outline-border-focus data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
    ],
    panel: 'ideasui-tabs__panel text-content-primary flex-1 outline-none',
  },

  variants: {
    orientation: {
      horizontal: {
        base: 'ideasui-tabs--horizontal flex-col',
        list: 'flex-row overflow-x-auto',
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
        tab: 'rounded-lg data-[selected]:bg-surface data-[selected]:text-content-primary data-[selected]:shadow-xs',
      },
      underline: {
        list: 'ideasui-tabs__list--underline border-border-base gap-4',
        tab: 'rounded-none border-transparent',
      },
      bordered: {
        list: 'ideasui-tabs__list--bordered border-border-base bg-surface gap-1 rounded-xl border p-1',
        tab: 'rounded-lg',
      },
      light: {
        list: 'ideasui-tabs__list--light gap-1',
        tab: 'rounded-lg',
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
        list: 'flex w-full border-b',
        tab: '-mb-px border-b-2 pb-2.5',
      },
    },
    {
      variant: 'underline',
      orientation: 'vertical',
      class: {
        list: 'border-r pr-0',
        tab: '-mr-px border-r-2 pr-4',
      },
    },

    // Underline selected colors
    {
      variant: 'underline',
      color: 'primary',
      class: { tab: 'data-[selected]:text-primary data-[selected]:border-primary' },
    },
    {
      variant: 'underline',
      color: 'neutral',
      class: { tab: 'data-[selected]:text-content-primary data-[selected]:border-border-strong' },
    },
    {
      variant: 'underline',
      color: 'success',
      class: { tab: 'data-[selected]:text-success data-[selected]:border-success' },
    },
    {
      variant: 'underline',
      color: 'warning',
      class: { tab: 'data-[selected]:text-warning data-[selected]:border-warning' },
    },
    {
      variant: 'underline',
      color: 'danger',
      class: { tab: 'data-[selected]:text-danger data-[selected]:border-danger' },
    },

    // Bordered selected colors
    {
      variant: 'bordered',
      color: 'primary',
      class: { tab: 'data-[selected]:bg-primary data-[selected]:text-on-primary' },
    },
    {
      variant: 'bordered',
      color: 'neutral',
      class: { tab: 'data-[selected]:bg-neutral data-[selected]:text-on-neutral' },
    },
    {
      variant: 'bordered',
      color: 'success',
      class: { tab: 'data-[selected]:bg-success data-[selected]:text-on-success' },
    },
    {
      variant: 'bordered',
      color: 'warning',
      class: { tab: 'data-[selected]:bg-warning data-[selected]:text-on-warning' },
    },
    {
      variant: 'bordered',
      color: 'danger',
      class: { tab: 'data-[selected]:bg-danger data-[selected]:text-on-danger' },
    },

    // Light selected colors
    {
      variant: 'light',
      color: 'primary',
      class: { tab: 'data-[selected]:bg-primary-subtle data-[selected]:text-primary' },
    },
    {
      variant: 'light',
      color: 'neutral',
      class: { tab: 'data-[selected]:bg-surface-muted data-[selected]:text-content-primary' },
    },
    {
      variant: 'light',
      color: 'success',
      class: { tab: 'data-[selected]:bg-success-subtle data-[selected]:text-success' },
    },
    {
      variant: 'light',
      color: 'warning',
      class: { tab: 'data-[selected]:bg-warning-subtle data-[selected]:text-warning' },
    },
    {
      variant: 'light',
      color: 'danger',
      class: { tab: 'data-[selected]:bg-danger-subtle data-[selected]:text-danger' },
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
