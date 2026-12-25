import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * Box recipe — maps layout and surface variant props to BEM and Tailwind CSS v4 tokens.
 * Uses only real IdeasUI OKLCH semantic tokens from `@ideasui/theme`.
 */
export const box = tv({
  base: 'ideasui-box box-border',

  variants: {
    surface: {
      default: 'ideasui-box--surface-default bg-surface',
      muted: 'ideasui-box--surface-muted bg-surface-muted',
      subtle: 'ideasui-box--surface-subtle bg-surface-subtle',
      raised: 'ideasui-box--surface-raised bg-surface-strong',
      overlay: 'ideasui-box--surface-overlay bg-surface-overlay',
    },

    radius: {
      none: 'ideasui-box--radius-none rounded-none',
      sm: 'ideasui-box--radius-sm rounded-sm',
      md: 'ideasui-box--radius-md rounded-md',
      lg: 'ideasui-box--radius-lg rounded-lg',
      xl: 'ideasui-box--radius-xl rounded-xl',
      '2xl': 'ideasui-box--radius-2xl rounded-2xl',
      full: 'ideasui-box--radius-full rounded-full',
    },

    shadow: {
      none: 'ideasui-box--shadow-none shadow-none',
      sm: 'ideasui-box--shadow-sm shadow-sm',
      md: 'ideasui-box--shadow-md shadow-md',
      lg: 'ideasui-box--shadow-lg shadow-lg',
      xl: 'ideasui-box--shadow-xl shadow-xl',
    },

    display: {
      block: 'block',
      inline: 'inline',
      'inline-block': 'inline-block',
      flex: 'flex',
      'inline-flex': 'inline-flex',
      grid: 'grid',
      'inline-grid': 'inline-grid',
      none: 'hidden',
    },

    direction: {
      row: 'flex-row',
      'row-reverse': 'flex-row-reverse',
      column: 'flex-col',
      'column-reverse': 'flex-col-reverse',
    },

    align: {
      start: 'items-start',
      center: 'items-center',
      end: 'items-end',
      stretch: 'items-stretch',
      baseline: 'items-baseline',
    },

    justify: {
      start: 'justify-start',
      center: 'justify-center',
      end: 'justify-end',
      between: 'justify-between',
      around: 'justify-around',
      evenly: 'justify-evenly',
    },

    wrap: {
      wrap: 'flex-wrap',
      nowrap: 'flex-nowrap',
      'wrap-reverse': 'flex-wrap-reverse',
    },

    overflow: {
      auto: 'overflow-auto',
      hidden: 'overflow-hidden',
      visible: 'overflow-visible',
      scroll: 'overflow-scroll',
      clip: 'overflow-clip',
    },

    overflowX: {
      auto: 'overflow-x-auto',
      hidden: 'overflow-x-hidden',
      visible: 'overflow-x-visible',
      scroll: 'overflow-x-scroll',
      clip: 'overflow-x-clip',
    },

    overflowY: {
      auto: 'overflow-y-auto',
      hidden: 'overflow-y-hidden',
      visible: 'overflow-y-visible',
      scroll: 'overflow-y-scroll',
      clip: 'overflow-y-clip',
    },

    position: {
      static: 'static',
      relative: 'relative',
      absolute: 'absolute',
      fixed: 'fixed',
      sticky: 'sticky',
    },

    border: {
      true: 'ideasui-box--border border border-solid',
    },

    borderColor: {
      default: 'ideasui-box--border-default border-border-base',
      primary: 'ideasui-box--border-primary border-primary',
      neutral: 'ideasui-box--border-neutral border-neutral',
      success: 'ideasui-box--border-success border-success',
      warning: 'ideasui-box--border-warning border-warning',
      danger: 'ideasui-box--border-danger border-danger',
    },

    borderStyle: {
      solid: 'border-solid',
      dashed: 'ideasui-box--border-dashed border-dashed',
      dotted: 'ideasui-box--border-dotted border-dotted',
    },

    isDisabled: {
      true: 'ideasui-box--disabled opacity-50 pointer-events-none cursor-not-allowed',
    },

    srOnly: {
      true: 'ideasui-box--sr-only sr-only',
    },
  },

  defaultVariants: {
    border: false,
    isDisabled: false,
    srOnly: false,
  },
});

export type BoxVariants = VariantProps<typeof box>;
export type BoxSlots = 'base';
export type BoxReturnType = ReturnType<typeof box>;
