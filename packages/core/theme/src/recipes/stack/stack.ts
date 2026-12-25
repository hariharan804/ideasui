import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * Stack recipe — maps one-dimensional flex layout props to BEM and Tailwind CSS v4 tokens.
 */
export const stack = tv({
  slots: {
    base: 'ideasui-stack flex',
    divider: 'ideasui-stack__divider flex shrink-0 items-center justify-center',
  },

  variants: {
    direction: {
      row: {
        base: 'ideasui-stack--row flex-row',
      },
      'row-reverse': {
        base: 'ideasui-stack--row-reverse flex-row-reverse',
      },
      column: {
        base: 'ideasui-stack--column flex-col',
      },
      'column-reverse': {
        base: 'ideasui-stack--column-reverse flex-col-reverse',
      },
    },

    align: {
      start: {
        base: 'ideasui-stack--align-start items-start',
      },
      center: {
        base: 'ideasui-stack--align-center items-center',
      },
      end: {
        base: 'ideasui-stack--align-end items-end',
      },
      stretch: {
        base: 'ideasui-stack--align-stretch items-stretch',
      },
      baseline: {
        base: 'ideasui-stack--align-baseline items-baseline',
      },
    },

    justify: {
      start: {
        base: 'ideasui-stack--justify-start justify-start',
      },
      center: {
        base: 'ideasui-stack--justify-center justify-center',
      },
      end: {
        base: 'ideasui-stack--justify-end justify-end',
      },
      between: {
        base: 'ideasui-stack--justify-between justify-between',
      },
      around: {
        base: 'ideasui-stack--justify-around justify-around',
      },
      evenly: {
        base: 'ideasui-stack--justify-evenly justify-evenly',
      },
    },

    wrap: {
      wrap: {
        base: 'ideasui-stack--wrap flex-wrap',
      },
      nowrap: {
        base: 'ideasui-stack--nowrap flex-nowrap',
      },
      'wrap-reverse': {
        base: 'ideasui-stack--wrap-reverse flex-wrap-reverse',
      },
    },

    isInline: {
      true: {
        base: 'ideasui-stack--inline inline-flex',
      },
    },
  },

  defaultVariants: {
    direction: 'column',
    align: 'stretch',
    justify: 'start',
    wrap: 'nowrap',
    isInline: false,
  },
});

export type StackVariants = VariantProps<typeof stack>;
export type StackSlots = keyof ReturnType<typeof stack>;
export type StackReturnType = ReturnType<typeof stack>;
