import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * Link recipe — maps anchor variant props to BEM and Tailwind CSS v4 tokens.
 * Uses only real IdeasUI OKLCH semantic tokens from `@ideasui/theme`.
 */
export const link = tv({
  slots: {
    base: [
      'ideasui-link inline-flex items-center gap-1',
      'cursor-pointer rounded-sm',
      'transition-[color,background-color,border-color,opacity,text-decoration-color] duration-150 motion-reduce:transition-none',
      'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-2',
    ],
    externalIcon: 'ideasui-link__external-icon inline-flex shrink-0 items-center',
  },

  variants: {
    variant: {
      default: {
        base: 'ideasui-link--default no-underline',
      },
      underline: {
        base: 'ideasui-link--underline decoration-current underline underline-offset-2',
      },
      'hover-underline': {
        base: 'ideasui-link--hover-underline hover:decoration-current no-underline hover:underline hover:underline-offset-2',
      },
      ghost: {
        base: 'ideasui-link--ghost opacity-70 no-underline hover:opacity-100',
      },
    },

    color: {
      primary: { base: 'ideasui-link--primary text-primary hover:opacity-80' },
      neutral: { base: 'ideasui-link--neutral text-neutral hover:opacity-80' },
      success: { base: 'ideasui-link--success text-success hover:opacity-80' },
      warning: { base: 'ideasui-link--warning text-warning hover:opacity-80' },
      danger: { base: 'ideasui-link--danger text-danger hover:opacity-80' },
      inherit: { base: 'ideasui-link--inherit text-inherit hover:opacity-80' },
    },

    size: {
      sm: { base: 'ideasui-link--sm text-xs' },
      md: { base: 'ideasui-link--md text-sm' },
      lg: { base: 'ideasui-link--lg text-base' },
    },

    isDisabled: {
      true: {
        base: 'ideasui-link--disabled pointer-events-none cursor-not-allowed opacity-50',
      },
    },

    isBold: {
      true: { base: 'ideasui-link--bold font-semibold' },
    },

    isBlock: {
      true: { base: 'ideasui-link--block flex w-full' },
    },
  },

  defaultVariants: {
    variant: 'hover-underline',
    color: 'primary',
    isDisabled: false,
    isBold: false,
    isBlock: false,
  },
});

export type LinkVariants = VariantProps<typeof link>;
export type LinkSlots = keyof ReturnType<typeof link>;
export type LinkReturnType = ReturnType<typeof link>;
