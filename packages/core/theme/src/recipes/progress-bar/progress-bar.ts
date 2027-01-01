import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

export const progressBar = tv({
  slots: {
    base: ['ideasui-progress-bar', 'flex w-full flex-col gap-2'],
    header: [
      'ideasui-progress-bar__header',
      'flex items-center justify-between gap-3 text-sm leading-none',
    ],
    label: ['ideasui-progress-bar__label', 'text-content-primary font-medium'],
    value: [
      'ideasui-progress-bar__value',
      'text-content-secondary shrink-0 font-mono text-xs font-medium tabular-nums',
    ],
    track: ['ideasui-progress-bar__track', 'bg-surface-muted relative w-full overflow-hidden'],
    indicator: [
      'ideasui-progress-bar__indicator',
      'h-full w-full origin-left rtl:origin-right',
      'transition-transform duration-300 ease-decelerate will-change-transform',
    ],
  },
  variants: {
    color: {
      default: {
        base: 'ideasui-progress-bar--default',
        indicator: 'bg-content-primary',
      },
      primary: {
        base: 'ideasui-progress-bar--primary',
        indicator: 'bg-primary',
      },
      secondary: {
        base: 'ideasui-progress-bar--secondary',
        indicator: 'bg-secondary',
      },
      tertiary: {
        base: 'ideasui-progress-bar--tertiary',
        indicator: 'bg-tertiary',
      },
      success: {
        base: 'ideasui-progress-bar--success',
        indicator: 'bg-success',
      },
      warning: {
        base: 'ideasui-progress-bar--warning',
        indicator: 'bg-warning',
      },
      danger: {
        base: 'ideasui-progress-bar--danger',
        indicator: 'bg-danger',
      },
      info: {
        base: 'ideasui-progress-bar--info',
        indicator: 'bg-info',
      },
    },
    variant: {
      solid: { base: 'ideasui-progress-bar--solid' },
      striped: {
        base: 'ideasui-progress-bar--striped',
        indicator: 'ideasui-progress-bar__indicator--striped',
      },
      animated: {
        base: 'ideasui-progress-bar--animated',
        indicator: 'ideasui-progress-bar__indicator--animated',
      },
      gradient: {
        base: 'ideasui-progress-bar--gradient',
        indicator: 'ideasui-progress-bar__indicator--gradient',
      },
    },
    size: {
      xs: {
        base: 'ideasui-progress-bar--xs gap-1.5',
        header: 'text-xs',
        track: 'h-1',
      },
      sm: {
        base: 'ideasui-progress-bar--sm gap-1.5',
        header: 'text-xs',
        track: 'h-1.5',
      },
      md: {
        base: 'ideasui-progress-bar--md gap-2',
        header: 'text-sm',
        track: 'h-2',
      },
      lg: {
        base: 'ideasui-progress-bar--lg gap-2.5',
        header: 'text-sm',
        track: 'h-3',
      },
    },
    radius: {
      none: {
        base: 'ideasui-progress-bar--radius-none',
        track: 'rounded-none',
        indicator: 'rounded-none',
      },
      sm: {
        base: 'ideasui-progress-bar--radius-sm',
        track: 'rounded-sm',
        indicator: 'rounded-sm',
      },
      md: {
        base: 'ideasui-progress-bar--radius-md',
        track: 'rounded-md',
        indicator: 'rounded-md',
      },
      lg: {
        base: 'ideasui-progress-bar--radius-lg',
        track: 'rounded-lg',
        indicator: 'rounded-lg',
      },
      full: {
        base: 'ideasui-progress-bar--radius-full',
        track: 'rounded-full',
        indicator: 'rounded-full',
      },
    },
    isIndeterminate: {
      true: {
        base: 'ideasui-progress-bar--indeterminate',
        indicator: 'ideasui-progress-bar__indicator--indeterminate w-2/5 transition-none',
      },
    },
  },
  defaultVariants: {
    color: 'primary',
    variant: 'solid',
    size: 'md',
    radius: 'full',
  },
});

export type ProgressBarVariants = VariantProps<typeof progressBar>;
