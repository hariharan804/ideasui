import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * Breadcrumb recipe — maps compound Breadcrumb slots to BEM and Tailwind CSS v4 OKLCH tokens.
 */
export const breadcrumb = tv({
  slots: {
    base: 'ideasui-breadcrumb inline-flex max-w-full',
    list: 'ideasui-breadcrumb__list m-0 flex list-none flex-wrap items-center gap-1.5 p-0',
    item: 'ideasui-breadcrumb__item text-content-secondary inline-flex items-center gap-1.5 transition-colors duration-150 ease-standard motion-reduce:transition-none [&_a]:transition-colors [&_a]:duration-150 [&_a]:ease-standard motion-reduce:[&_a]:transition-none',
    separator:
      'ideasui-breadcrumb__separator text-content-muted inline-flex shrink-0 items-center select-none',
    ellipsis:
      'ideasui-breadcrumb__ellipsis text-content-muted inline-flex shrink-0 items-center px-1 select-none',
  },

  variants: {
    variant: {
      default: {
        base: 'ideasui-breadcrumb--default',
      },
      solid: {
        base: 'ideasui-breadcrumb--solid bg-surface-muted rounded-lg px-3 py-1.5',
      },
      bordered: {
        base: 'ideasui-breadcrumb--bordered border-border-base bg-surface rounded-lg border px-3 py-1.5',
      },
    },

    size: {
      sm: { list: 'text-xs' },
      md: { list: 'text-sm' },
      lg: { list: 'text-base' },
    },

    isCurrent: {
      true: { item: 'text-content-primary font-medium' },
    },
  },

  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
});

export type BreadcrumbVariants = VariantProps<typeof breadcrumb>;
export type BreadcrumbSlots = keyof ReturnType<typeof breadcrumb>;
export type BreadcrumbReturnType = ReturnType<typeof breadcrumb>;
