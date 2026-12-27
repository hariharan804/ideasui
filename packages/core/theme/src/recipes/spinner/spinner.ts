import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

export const spinner = tv({
  slots: {
    base: 'ideasui-spinner inline-flex items-center justify-center gap-2',
    indicator:
      'ideasui-spinner__indicator relative inline-flex shrink-0 items-center justify-center',
    text: 'ideasui-spinner__text flex flex-col gap-0.5',
    label: 'ideasui-spinner__label text-content-primary text-sm font-medium leading-tight',
    description: 'ideasui-spinner__description text-content-secondary text-xs leading-snug',
    overlay: 'ideasui-spinner__overlay inset-0 z-[75] flex items-center justify-center',
    wrapper: 'ideasui-spinner__wrapper relative inline-block',
  },

  variants: {
    size: {
      xs: { indicator: 'size-3.5', label: 'text-xs' },
      sm: { indicator: 'size-4', label: 'text-xs' },
      md: { indicator: 'size-6', label: 'text-sm' },
      lg: { indicator: 'size-8', label: 'text-base' },
      xl: { indicator: 'size-12', label: 'text-lg' },
    },
    color: {
      current: { indicator: 'text-current' },
      default: { indicator: 'text-content-secondary' },
      primary: { indicator: 'text-primary' },
      secondary: { indicator: 'text-secondary' },
      tertiary: { indicator: 'text-tertiary' },
      success: { indicator: 'text-success' },
      warning: { indicator: 'text-warning' },
      danger: { indicator: 'text-danger' },
      info: { indicator: 'text-info' },
    },
    labelPlacement: {
      bottom: { base: 'flex-col', text: 'items-center text-center' },
      top: { base: 'flex-col-reverse', text: 'items-center text-center' },
      start: { base: 'flex-row-reverse', text: 'items-end text-end' },
      end: { base: 'flex-row', text: 'items-start text-start' },
    },
    visualVariant: {
      inline: {},
      full: { overlay: 'absolute size-full' },
      overlay: { overlay: 'fixed h-dvh w-screen' },
    },
    backdrop: {
      blur: { overlay: 'bg-surface/65 backdrop-blur-sm' },
      solid: { overlay: 'bg-surface' },
      opaque: { overlay: 'bg-neutral/45' },
      transparent: { overlay: 'bg-transparent' },
    },
  },

  defaultVariants: {
    size: 'md',
    color: 'primary',
    labelPlacement: 'bottom',
    visualVariant: 'inline',
    backdrop: 'blur',
  },
});

export type SpinnerVariants = VariantProps<typeof spinner>;
export type SpinnerSlots = keyof ReturnType<typeof spinner>;
export type SpinnerReturnType = ReturnType<typeof spinner>;
