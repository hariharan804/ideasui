import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

export const tooltip = tv({
  slots: {
    content: [
      'ideasui-tooltip__content z-[80] max-w-xs rounded-lg px-2.5 py-1.5 text-xs font-medium shadow-md outline-none select-none',
    ],
    arrow: 'ideasui-tooltip__arrow',
  },

  variants: {
    size: {
      sm: { content: 'px-2 py-1 text-xs' },
      md: { content: 'px-2.5 py-1.5 text-xs' },
      lg: { content: 'px-3 py-2 text-sm' },
    },
    color: {
      default: { content: 'bg-surface-overlay text-content-primary border-border-base border' },
      primary: { content: 'bg-primary text-on-primary' },
      secondary: { content: 'bg-secondary text-on-secondary' },
      success: { content: 'bg-success text-on-success' },
      warning: { content: 'bg-warning text-on-warning' },
      danger: { content: 'bg-danger text-on-danger' },
      info: { content: 'bg-info text-on-info' },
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
