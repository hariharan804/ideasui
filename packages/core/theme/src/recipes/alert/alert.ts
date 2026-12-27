import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

export const alert = tv({
  slots: {
    base: [
      'ideasui-alert',
      'relative flex w-full items-start gap-3 text-start',
      'transition-colors duration-200',
    ],
    icon: ['ideasui-alert__icon', 'inline-flex shrink-0 items-center justify-center'],
    content: ['ideasui-alert__content', 'flex min-w-0 flex-1 flex-col gap-1'],
    title: ['ideasui-alert__title', 'font-medium leading-snug'],
    description: ['ideasui-alert__description', 'leading-relaxed opacity-90'],
    action: ['ideasui-alert__action', 'flex shrink-0 flex-wrap items-center gap-2 self-center'],
    closeButton: [
      'ideasui-alert__close-button',
      'ms-auto inline-flex shrink-0 cursor-pointer items-center justify-center rounded-md p-1',
      'opacity-70 transition-opacity hover:opacity-100',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus',
      '[-webkit-tap-highlight-color:transparent]',
    ],
  },
  variants: {
    status: {
      default: { base: 'ideasui-alert--default' },
      info: { base: 'ideasui-alert--info' },
      success: { base: 'ideasui-alert--success' },
      warning: { base: 'ideasui-alert--warning' },
      danger: { base: 'ideasui-alert--danger' },
    },
    variant: {
      soft: { base: 'ideasui-alert--soft' },
      solid: { base: 'ideasui-alert--solid' },
      outline: { base: 'ideasui-alert--outline border bg-transparent' },
      bordered: { base: 'ideasui-alert--bordered border bg-surface' },
      subtle: {
        base: 'ideasui-alert--subtle border border-border-base bg-surface-subtle text-content-primary',
      },
      accent: { base: 'ideasui-alert--accent border-s-4 bg-surface-subtle text-content-primary' },
    },
    size: {
      sm: {
        base: 'ideasui-alert--sm gap-2.5 px-3 py-2 text-xs',
        icon: 'mt-0.5 [&_svg]:h-4 [&_svg]:w-4',
        title: 'text-xs',
        description: 'text-xs',
        closeButton: '[&_svg]:h-3.5 [&_svg]:w-3.5',
      },
      md: {
        base: 'ideasui-alert--md gap-3 px-4 py-3 text-sm',
        icon: 'mt-0.5 [&_svg]:h-5 [&_svg]:w-5',
        title: 'text-sm',
        description: 'text-sm',
        closeButton: '[&_svg]:h-4 [&_svg]:w-4',
      },
      lg: {
        base: 'ideasui-alert--lg gap-3.5 px-5 py-4 text-base',
        icon: 'mt-0.5 [&_svg]:h-5 [&_svg]:w-5',
        title: 'text-base',
        description: 'text-sm',
        closeButton: '[&_svg]:h-4 [&_svg]:w-4',
      },
    },
    radius: {
      none: { base: 'ideasui-alert--radius-none rounded-none' },
      sm: { base: 'ideasui-alert--radius-sm rounded-sm' },
      md: { base: 'ideasui-alert--radius-md rounded-md' },
      lg: { base: 'ideasui-alert--radius-lg rounded-lg' },
      full: { base: 'ideasui-alert--radius-full rounded-full px-5' },
    },
  },
  compoundVariants: [
    // Soft
    {
      variant: 'soft',
      status: 'default',
      class: { base: 'bg-surface-muted text-content-primary', icon: 'text-content-secondary' },
    },
    {
      variant: 'soft',
      status: 'info',
      class: { base: 'bg-info-subtle text-content-primary', icon: 'text-info' },
    },
    {
      variant: 'soft',
      status: 'success',
      class: { base: 'bg-success-subtle text-content-primary', icon: 'text-success' },
    },
    {
      variant: 'soft',
      status: 'warning',
      class: { base: 'bg-warning-subtle text-content-primary', icon: 'text-warning' },
    },
    {
      variant: 'soft',
      status: 'danger',
      class: { base: 'bg-danger-subtle text-content-primary', icon: 'text-danger' },
    },

    // Solid
    {
      variant: 'solid',
      status: 'default',
      class: { base: 'bg-content-primary text-content-inverse', icon: 'text-content-inverse' },
    },
    {
      variant: 'solid',
      status: 'info',
      class: { base: 'bg-info text-on-info', icon: 'text-on-info' },
    },
    {
      variant: 'solid',
      status: 'success',
      class: { base: 'bg-success text-on-success', icon: 'text-on-success' },
    },
    {
      variant: 'solid',
      status: 'warning',
      class: { base: 'bg-warning text-on-warning', icon: 'text-on-warning' },
    },
    {
      variant: 'solid',
      status: 'danger',
      class: { base: 'bg-danger text-on-danger', icon: 'text-on-danger' },
    },

    // Outline
    {
      variant: 'outline',
      status: 'default',
      class: { base: 'border-border-base text-content-primary', icon: 'text-content-secondary' },
    },
    {
      variant: 'outline',
      status: 'info',
      class: { base: 'border-info text-content-primary', icon: 'text-info' },
    },
    {
      variant: 'outline',
      status: 'success',
      class: { base: 'border-success text-content-primary', icon: 'text-success' },
    },
    {
      variant: 'outline',
      status: 'warning',
      class: { base: 'border-warning text-content-primary', icon: 'text-warning' },
    },
    {
      variant: 'outline',
      status: 'danger',
      class: { base: 'border-danger text-content-primary', icon: 'text-danger' },
    },

    // Bordered
    {
      variant: 'bordered',
      status: 'default',
      class: { base: 'border-border-base text-content-primary', icon: 'text-content-secondary' },
    },
    {
      variant: 'bordered',
      status: 'info',
      class: { base: 'border-info/40 text-content-primary', icon: 'text-info' },
    },
    {
      variant: 'bordered',
      status: 'success',
      class: { base: 'border-success/40 text-content-primary', icon: 'text-success' },
    },
    {
      variant: 'bordered',
      status: 'warning',
      class: { base: 'border-warning/40 text-content-primary', icon: 'text-warning' },
    },
    {
      variant: 'bordered',
      status: 'danger',
      class: { base: 'border-danger/40 text-content-primary', icon: 'text-danger' },
    },

    // Subtle
    { variant: 'subtle', status: 'default', class: { icon: 'text-content-secondary' } },
    { variant: 'subtle', status: 'info', class: { icon: 'text-info' } },
    { variant: 'subtle', status: 'success', class: { icon: 'text-success' } },
    { variant: 'subtle', status: 'warning', class: { icon: 'text-warning' } },
    { variant: 'subtle', status: 'danger', class: { icon: 'text-danger' } },

    // Accent (logical start border)
    {
      variant: 'accent',
      status: 'default',
      class: { base: 'border-s-border-base', icon: 'text-content-secondary' },
    },
    { variant: 'accent', status: 'info', class: { base: 'border-s-info', icon: 'text-info' } },
    {
      variant: 'accent',
      status: 'success',
      class: { base: 'border-s-success', icon: 'text-success' },
    },
    {
      variant: 'accent',
      status: 'warning',
      class: { base: 'border-s-warning', icon: 'text-warning' },
    },
    {
      variant: 'accent',
      status: 'danger',
      class: { base: 'border-s-danger', icon: 'text-danger' },
    },
  ],
  defaultVariants: {
    status: 'default',
    variant: 'soft',
    size: 'md',
    radius: 'lg',
  },
});

export type AlertVariants = VariantProps<typeof alert>;
