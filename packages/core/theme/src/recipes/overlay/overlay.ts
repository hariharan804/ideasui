import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * Shared overlay recipe powering SelectPopover, Popover, Popper, Tooltip, Modal, Drawer, and Toast.
 * Uses clean opacity + transform transitions (never mixes CSS transform with Tailwind v4 translate/scale).
 */
export const overlay = tv({
  slots: {
    surface: [
      'ideasui-overlay__surface bg-surface-overlay border-border-base text-content-primary',
      'box-border border outline-none',
    ],
    positioner: [
      'ideasui-overlay__positioner box-border flex flex-col overflow-hidden',
      'will-change-transform',
    ],
    backdrop: [
      'ideasui-overlay__backdrop bg-neutral/40 fixed inset-0 outline-none',
      'transition-opacity duration-200 ease-decelerate motion-reduce:transition-none',
      'data-[entering]:opacity-0 data-[exiting]:opacity-0',
    ],
    arrow: 'ideasui-overlay__arrow fill-surface-overlay stroke-border-base',
  },

  variants: {
    layer: {
      dropdown: {
        surface: 'z-50',
        positioner: 'z-50',
        backdrop: 'z-50',
      },
      popover: {
        surface: 'z-[60]',
        positioner: 'z-[60]',
        backdrop: 'z-[60]',
      },
      modal: {
        surface: 'z-[70]',
        positioner: 'z-[70]',
        backdrop: 'z-[70]',
      },
      drawer: {
        surface: 'z-[70]',
        positioner: 'z-[70]',
        backdrop: 'z-[70]',
      },
      tooltip: {
        surface: 'z-[80]',
        positioner: 'z-[80]',
        backdrop: 'z-[80]',
      },
      toast: {
        surface: 'z-[90]',
        positioner: 'z-[90]',
        backdrop: 'z-[90]',
      },
    },

    elevation: {
      none: { surface: 'shadow-none' },
      sm: { surface: 'shadow-sm' },
      md: { surface: 'shadow-md' },
      lg: { surface: 'shadow-lg' },
      xl: { surface: 'shadow-xl' },
    },

    radius: {
      none: { surface: 'rounded-none' },
      sm: { surface: 'rounded-sm' },
      md: { surface: 'rounded-md' },
      lg: { surface: 'rounded-lg' },
      xl: { surface: 'rounded-xl' },
      '2xl': { surface: 'rounded-2xl' },
    },

    padding: {
      none: { surface: 'p-0' },
      sm: { surface: 'p-1' },
      md: { surface: 'p-3' },
      lg: { surface: 'p-5' },
    },

    isBlurred: {
      true: {
        backdrop: 'backdrop-blur-[2px]',
      },
    },
  },

  defaultVariants: {
    layer: 'popover',
    elevation: 'lg',
    radius: 'xl',
    padding: 'sm',
    isBlurred: false,
  },
});

export type OverlayVariants = VariantProps<typeof overlay>;
export type OverlaySlots = keyof ReturnType<typeof overlay>;
export type OverlayReturnType = ReturnType<typeof overlay>;
