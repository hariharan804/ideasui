import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * Spinner recipe — enterprise indeterminate loading indicators using OKLCH semantic tokens.
 */
export const spinner = tv({
  slots: {
    base: 'ideasui-spinner inline-flex items-center justify-center',
    indicator:
      'ideasui-spinner__indicator relative inline-flex shrink-0 items-center justify-center',
    text: 'ideasui-spinner__text flex flex-col gap-0.5',
    label: 'ideasui-spinner__label text-content-primary font-medium leading-none',
    description: 'ideasui-spinner__description text-content-secondary leading-snug',
    wrapper: 'ideasui-spinner__wrapper relative',
    overlay: 'ideasui-spinner__overlay flex items-center justify-center',
  },

  variants: {
    size: {
      xs: { indicator: 'size-3.5', label: 'text-[11px]', description: 'text-[10px]' },
      sm: { indicator: 'size-4', label: 'text-xs', description: 'text-[11px]' },
      md: { indicator: 'size-6', label: 'text-sm', description: 'text-xs' },
      lg: { indicator: 'size-8', label: 'text-sm', description: 'text-xs' },
      xl: { indicator: 'size-12', label: 'text-base', description: 'text-sm' },
    },

    color: {
      current: { indicator: 'text-current' },
      default: { indicator: 'text-neutral' },
      primary: { indicator: 'text-primary' },
      secondary: { indicator: 'text-secondary' },
      tertiary: { indicator: 'text-tertiary' },
      success: { indicator: 'text-success' },
      warning: { indicator: 'text-warning' },
      danger: { indicator: 'text-danger' },
      info: { indicator: 'text-info' },
    },

    labelPlacement: {
      bottom: { base: 'flex-col gap-2', text: 'items-center text-center' },
      top: { base: 'flex-col-reverse gap-2', text: 'items-center text-center' },
      end: { base: 'flex-row gap-2.5', text: 'items-start text-start' },
      start: { base: 'flex-row-reverse gap-2.5', text: 'items-end text-end' },
    },

    speed: {
      slow: { indicator: '[--ideasui-spinner-duration:1.4s]' },
      normal: { indicator: '[--ideasui-spinner-duration:0.85s]' },
      fast: { indicator: '[--ideasui-spinner-duration:0.5s]' },
    },

    thickness: {
      thin: { indicator: '[--ideasui-spinner-stroke:2px]' },
      normal: { indicator: '[--ideasui-spinner-stroke:3px]' },
      thick: { indicator: '[--ideasui-spinner-stroke:4px]' },
    },

    visualVariant: {
      inline: {},
      full: { overlay: 'absolute inset-0 z-10 h-full w-full' },
      overlay: { overlay: 'fixed inset-0 z-[100] h-screen w-screen' },
    },

    backdrop: {
      blur: { overlay: 'bg-neutral/35 backdrop-blur-sm' },
      solid: { overlay: 'bg-surface' },
      opaque: { overlay: 'bg-neutral/45' },
      transparent: { overlay: 'bg-transparent' },
    },
  },

  defaultVariants: {
    size: 'md',
    color: 'primary',
    labelPlacement: 'bottom',
    speed: 'normal',
    thickness: 'normal',
    visualVariant: 'inline',
    backdrop: 'blur',
  },
});

export type SpinnerVariants = VariantProps<typeof spinner>;
export type SpinnerSlots = keyof ReturnType<typeof spinner>;
export type SpinnerReturnType = ReturnType<typeof spinner>;
