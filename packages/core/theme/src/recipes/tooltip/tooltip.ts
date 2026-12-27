import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * Tooltip recipe — reuses OKLCH inverse & semantic tokens with smooth directional animations.
 */
export const tooltip = tv({
  slots: {
    content: [
      'ideasui-tooltip__content group/tooltip z-[80] max-w-xs rounded-lg shadow-md outline-none',
      'font-medium leading-snug',
    ],
    arrow: 'ideasui-tooltip__arrow',
  },

  variants: {
    size: {
      sm: { content: 'px-2 py-1 text-[11px]' },
      md: { content: 'px-2.5 py-1.5 text-xs' },
      lg: { content: 'px-3.5 py-2 text-sm' },
    },

    color: {
      default: {
        content: 'bg-neutral text-on-neutral',
        arrow: '[&_svg]:fill-neutral',
      },
      primary: {
        content: 'bg-primary text-on-primary',
        arrow: '[&_svg]:fill-primary',
      },
      secondary: {
        content: 'bg-secondary text-on-secondary',
        arrow: '[&_svg]:fill-secondary',
      },
      success: {
        content: 'bg-success text-on-success',
        arrow: '[&_svg]:fill-success',
      },
      warning: {
        content: 'bg-warning text-on-warning',
        arrow: '[&_svg]:fill-warning',
      },
      danger: {
        content: 'bg-danger text-on-danger',
        arrow: '[&_svg]:fill-danger',
      },
      info: {
        content: 'bg-info text-on-info',
        arrow: '[&_svg]:fill-info',
      },
    },
  },

  defaultVariants: {
    size: 'md',
    color: 'default',
  },
});

export type TooltipVariants = VariantProps<typeof tooltip>;
export type TooltipSlots = keyof ReturnType<typeof tooltip>;
export type TooltipReturnType = ReturnType<typeof tooltip>;
