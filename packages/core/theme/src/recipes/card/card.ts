import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * Card recipe — maps compound card slot props to BEM and Tailwind CSS v4 OKLCH tokens.
 */
export const card = tv({
  slots: {
    base: [
      'ideasui-card relative box-border flex flex-col overflow-hidden',
      'transition-[color,background-color,border-color,box-shadow,transform,translate,scale] duration-200 ease-decelerate outline-none',
    ],
    header: 'ideasui-card__header flex shrink-0 items-center gap-3',
    body: 'ideasui-card__body flex flex-1 flex-col gap-2 overflow-y-auto',
    footer: 'ideasui-card__footer flex shrink-0 items-center gap-3',
    media: 'ideasui-card__media relative w-full shrink-0 overflow-hidden',
    mediaInner: 'block h-full w-full transition-transform duration-300 ease-decelerate',
    title: 'ideasui-card__title text-content-primary leading-snug font-semibold',
    description: 'ideasui-card__description text-content-secondary leading-relaxed',
  },

  variants: {
    variant: {
      elevated: {
        base: 'ideasui-card--elevated bg-surface border-0 shadow-md',
      },
      outlined: {
        base: 'ideasui-card--outlined bg-surface border-border-base border shadow-none',
      },
      filled: {
        base: 'ideasui-card--filled bg-surface-muted border-0 shadow-none',
      },
      ghost: {
        base: 'ideasui-card--ghost border-0 bg-transparent shadow-none',
      },
    },

    color: {
      default: {},
      primary: { base: 'ideasui-card--primary bg-primary-subtle border-primary/20' },
      neutral: { base: 'ideasui-card--neutral bg-neutral-subtle border-neutral/20' },
      success: { base: 'ideasui-card--success bg-success-subtle border-success/20' },
      warning: { base: 'ideasui-card--warning bg-warning-subtle border-warning/20' },
      danger: { base: 'ideasui-card--danger bg-danger-subtle border-danger/20' },
    },

    size: {
      sm: {
        base: 'ideasui-card--sm',
        header: 'px-4 pt-4 pb-2',
        body: 'px-4 py-3',
        footer: 'px-4 pt-2 pb-4',
        title: 'text-sm',
        description: 'text-xs',
      },
      md: {
        base: 'ideasui-card--md',
        header: 'px-5 pt-5 pb-3',
        body: 'px-5 py-4',
        footer: 'px-5 pt-3 pb-5',
        title: 'text-base',
        description: 'text-sm',
      },
      lg: {
        base: 'ideasui-card--lg',
        header: 'px-6 pt-6 pb-4',
        body: 'px-6 py-5',
        footer: 'px-6 pt-4 pb-6',
        title: 'text-lg',
        description: 'text-sm',
      },
    },

    radius: {
      none: { base: 'ideasui-card--radius-none rounded-none' },
      sm: { base: 'ideasui-card--radius-sm rounded-sm' },
      md: { base: 'ideasui-card--radius-md rounded-md' },
      lg: { base: 'ideasui-card--radius-lg rounded-lg' },
      xl: { base: 'ideasui-card--radius-xl rounded-xl' },
      '2xl': { base: 'ideasui-card--radius-2xl rounded-2xl' },
    },

    shadow: {
      none: { base: 'ideasui-card--shadow-none shadow-none' },
      sm: { base: 'ideasui-card--shadow-sm shadow-sm' },
      md: { base: 'ideasui-card--shadow-md shadow-md' },
      lg: { base: 'ideasui-card--shadow-lg shadow-lg' },
      xl: { base: 'ideasui-card--shadow-xl shadow-xl' },
    },

    isHoverable: {
      true: {
        base: [
          'ideasui-card--hoverable cursor-pointer',
          'hover:-translate-y-0.5 hover:shadow-lg',
          'active:translate-y-0 active:shadow-md',
        ],
      },
    },

    isPressable: {
      true: {
        base: [
          'ideasui-card--pressable cursor-pointer select-none',
          'active:scale-[0.98] active:shadow-sm',
          'focus-visible:ring-border-focus focus-visible:ring-2 focus-visible:ring-offset-2',
        ],
      },
    },

    isDisabled: {
      true: {
        base: 'ideasui-card--disabled pointer-events-none cursor-not-allowed opacity-50',
      },
    },

    isBlurred: {
      true: {
        base: 'ideasui-card--blurred backdrop-blur-md backdrop-saturate-150',
      },
    },

    isZoomed: {
      true: {
        media: 'ideasui-card__media--zoomed',
        mediaInner: 'group-hover/card:scale-110',
      },
    },

    footerJustify: {
      start: { footer: 'ideasui-card__footer--start justify-start' },
      center: { footer: 'ideasui-card__footer--center justify-center' },
      end: { footer: 'ideasui-card__footer--end justify-end' },
      between: { footer: 'ideasui-card__footer--between justify-between' },
    },

    hasHeaderDivider: {
      true: { header: 'ideasui-card__header--divider border-border-base border-b' },
    },

    hasFooterDivider: {
      true: { footer: 'ideasui-card__footer--divider border-border-base border-t' },
    },
  },

  compoundVariants: [
    { variant: 'outlined', color: 'primary', class: { base: 'border-primary/30' } },
    { variant: 'outlined', color: 'neutral', class: { base: 'border-neutral/30' } },
    { variant: 'outlined', color: 'success', class: { base: 'border-success/30' } },
    { variant: 'outlined', color: 'warning', class: { base: 'border-warning/30' } },
    { variant: 'outlined', color: 'danger', class: { base: 'border-danger/30' } },
    { isHoverable: true, variant: 'elevated', class: { base: 'hover:shadow-xl' } },
    {
      isHoverable: true,
      variant: 'outlined',
      class: { base: 'hover:border-border-strong hover:shadow-md' },
    },
  ],

  defaultVariants: {
    variant: 'elevated',
    color: 'default',
    size: 'md',
    radius: 'xl',
    isHoverable: false,
    isPressable: false,
    isDisabled: false,
    isBlurred: false,
    footerJustify: 'start',
  },
});

export type CardVariants = VariantProps<typeof card>;
export type CardSlots = keyof ReturnType<typeof card>;
export type CardReturnType = ReturnType<typeof card>;
