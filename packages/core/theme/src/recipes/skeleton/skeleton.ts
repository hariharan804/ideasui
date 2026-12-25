import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * Skeleton recipe — maps loading placeholder props to BEM and Tailwind CSS v4 OKLCH tokens.
 */
export const skeleton = tv({
  base: 'ideasui-skeleton relative overflow-hidden before:pointer-events-none before:absolute before:inset-0',

  variants: {
    radius: {
      none: 'ideasui-skeleton--radius-none rounded-none',
      sm: 'ideasui-skeleton--radius-sm rounded-sm',
      md: 'ideasui-skeleton--radius-md rounded-md',
      lg: 'ideasui-skeleton--radius-lg rounded-lg',
      xl: 'ideasui-skeleton--radius-xl rounded-xl',
      '2xl': 'ideasui-skeleton--radius-2xl rounded-2xl',
      full: 'ideasui-skeleton--radius-full rounded-full',
    },

    animation: {
      shimmer: 'ideasui-skeleton--shimmer',
      pulse: 'ideasui-skeleton--pulse',
      none: 'ideasui-skeleton--none',
    },

    speed: {
      slow: 'ideasui-skeleton--slow',
      normal: 'ideasui-skeleton--normal',
      fast: 'ideasui-skeleton--fast',
    },

    color: {
      default: 'ideasui-skeleton--default bg-surface-muted',
      primary: 'ideasui-skeleton--primary bg-primary-subtle',
      neutral: 'ideasui-skeleton--neutral bg-neutral-subtle',
    },

    isLoaded: {
      true: 'ideasui-skeleton--loaded pointer-events-none opacity-0',
      false: 'opacity-100',
    },
  },

  defaultVariants: {
    radius: 'md',
    animation: 'shimmer',
    speed: 'normal',
    color: 'default',
    isLoaded: false,
  },
});

export type SkeletonVariants = VariantProps<typeof skeleton>;
export type SkeletonReturnType = ReturnType<typeof skeleton>;
