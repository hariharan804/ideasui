import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

const COLOR_VARIANTS = {
  primary: {
    base: 'ideasui-stepper--primary',
    indicator: [
      'data-[status=active]:bg-primary data-[status=active]:border-primary data-[status=active]:text-on-primary data-[status=active]:ring-4 data-[status=active]:ring-primary/15',
      'data-[status=completed]:bg-primary data-[status=completed]:border-primary data-[status=completed]:text-on-primary',
      'data-[status=loading]:bg-primary data-[status=loading]:border-primary data-[status=loading]:text-on-primary data-[status=loading]:ring-4 data-[status=loading]:ring-primary/15',
    ],
    separator: 'data-[completed=true]:bg-primary',
  },
  secondary: {
    base: 'ideasui-stepper--secondary',
    indicator: [
      'data-[status=active]:bg-secondary data-[status=active]:border-secondary data-[status=active]:text-on-secondary data-[status=active]:ring-4 data-[status=active]:ring-secondary/15',
      'data-[status=completed]:bg-secondary data-[status=completed]:border-secondary data-[status=completed]:text-on-secondary',
      'data-[status=loading]:bg-secondary data-[status=loading]:border-secondary data-[status=loading]:text-on-secondary data-[status=loading]:ring-4 data-[status=loading]:ring-secondary/15',
    ],
    separator: 'data-[completed=true]:bg-secondary',
  },
  success: {
    base: 'ideasui-stepper--success',
    indicator: [
      'data-[status=active]:bg-success data-[status=active]:border-success data-[status=active]:text-on-success data-[status=active]:ring-4 data-[status=active]:ring-success/15',
      'data-[status=completed]:bg-success data-[status=completed]:border-success data-[status=completed]:text-on-success',
      'data-[status=loading]:bg-success data-[status=loading]:border-success data-[status=loading]:text-on-success data-[status=loading]:ring-4 data-[status=loading]:ring-success/15',
    ],
    separator: 'data-[completed=true]:bg-success',
  },
  warning: {
    base: 'ideasui-stepper--warning',
    indicator: [
      'data-[status=active]:bg-warning data-[status=active]:border-warning data-[status=active]:text-on-warning data-[status=active]:ring-4 data-[status=active]:ring-warning/20',
      'data-[status=completed]:bg-warning data-[status=completed]:border-warning data-[status=completed]:text-on-warning',
      'data-[status=loading]:bg-warning data-[status=loading]:border-warning data-[status=loading]:text-on-warning data-[status=loading]:ring-4 data-[status=loading]:ring-warning/20',
    ],
    separator: 'data-[completed=true]:bg-warning',
  },
  danger: {
    base: 'ideasui-stepper--danger',
    indicator: [
      'data-[status=active]:bg-danger data-[status=active]:border-danger data-[status=active]:text-on-danger data-[status=active]:ring-4 data-[status=active]:ring-danger/15',
      'data-[status=completed]:bg-danger data-[status=completed]:border-danger data-[status=completed]:text-on-danger',
      'data-[status=loading]:bg-danger data-[status=loading]:border-danger data-[status=loading]:text-on-danger data-[status=loading]:ring-4 data-[status=loading]:ring-danger/15',
    ],
    separator: 'data-[completed=true]:bg-danger',
  },
  info: {
    base: 'ideasui-stepper--info',
    indicator: [
      'data-[status=active]:bg-info data-[status=active]:border-info data-[status=active]:text-on-info data-[status=active]:ring-4 data-[status=active]:ring-info/15',
      'data-[status=completed]:bg-info data-[status=completed]:border-info data-[status=completed]:text-on-info',
      'data-[status=loading]:bg-info data-[status=loading]:border-info data-[status=loading]:text-on-info data-[status=loading]:ring-4 data-[status=loading]:ring-info/15',
    ],
    separator: 'data-[completed=true]:bg-info',
  },
} as const;

export const stepper = tv({
  slots: {
    base: ['ideasui-stepper', 'w-full'],
    list: ['ideasui-stepper__list', 'm-0 flex w-full list-none p-0'],
    item: ['ideasui-stepper__item', 'relative flex min-w-0'],
    trigger: [
      'ideasui-stepper__trigger',
      'group relative z-10 flex min-w-0 items-center gap-3 rounded-xl px-1.5 py-1 text-start transition-[color,background-color,border-color,box-shadow] duration-150',
      'hover:bg-surface-subtle/70 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent',
      'focus-visible:outline-border-focus/60 focus-visible:outline-2 focus-visible:outline-offset-2',
      '[-webkit-tap-highlight-color:transparent]',
    ],
    indicator: [
      'ideasui-stepper__indicator',
      'inline-flex shrink-0 items-center justify-center rounded-full font-semibold tabular-nums transition-[color,background-color,border-color,box-shadow] duration-200',
      'data-[status=error]:bg-danger data-[status=error]:border-danger data-[status=error]:text-on-danger data-[status=error]:ring-4 data-[status=error]:ring-danger/15',
    ],
    textGroup: ['ideasui-stepper__text', 'flex min-w-0 flex-col gap-0.5'],
    title: [
      'ideasui-stepper__title',
      'text-content-primary truncate leading-snug font-medium transition-colors',
      'data-[status=active]:font-semibold data-[status=active]:text-content-primary',
      'data-[status=upcoming]:text-content-muted',
      'data-[status=error]:text-danger data-[status=error]:font-semibold',
    ],
    description: ['ideasui-stepper__description', 'text-content-muted text-xs leading-snug'],
    separator: [
      'ideasui-stepper__separator',
      'bg-border-base shrink-0 rounded-full transition-colors duration-300',
    ],
    content: ['ideasui-stepper__content', 'text-content-secondary text-sm leading-relaxed'],
  },
  variants: {
    orientation: {
      horizontal: {
        base: 'ideasui-stepper--horizontal',
        list: 'flex-row items-center justify-between gap-2',
        item: 'flex-1 flex-row items-center gap-2 last:flex-none',
        separator: 'h-0.5 flex-1',
        content: 'mt-4',
      },
      vertical: {
        base: 'ideasui-stepper--vertical',
        list: 'flex-col gap-0',
        item: 'flex-col items-stretch pb-6 last:pb-0',
        trigger: 'w-fit items-start self-start',
        separator: 'absolute start-[21px] top-[42px] bottom-[2px] w-0.5',
        content: 'ms-[44px] pt-2 pb-1',
      },
    },
    variant: {
      default: {
        base: 'ideasui-stepper--default',
        indicator: 'border-border-base bg-surface text-content-secondary border shadow-xs',
      },
      outline: {
        base: 'ideasui-stepper--outline',
        indicator: 'border-border-base text-content-secondary border-2 bg-transparent',
      },
      solid: {
        base: 'ideasui-stepper--solid',
        indicator: 'bg-surface-muted text-content-secondary',
      },
      bar: {
        base: 'ideasui-stepper--bar',
        list: 'gap-3',
        item: 'flex-1 flex-col items-stretch gap-2 last:flex-1',
        trigger: 'w-full flex-col items-start gap-2.5 px-0 py-0 hover:bg-transparent',
        indicator: 'bg-surface-muted block h-1.5 w-full min-w-0 shrink-0 rounded-full ring-0',
        separator: 'hidden',
      },
      dots: {
        base: 'ideasui-stepper--dots',
        indicator: 'bg-surface-muted size-2.5 shrink-0 rounded-full',
        textGroup: 'sr-only',
        trigger: 'px-0 py-0 hover:bg-transparent',
        separator: 'h-0.5 flex-1',
      },
    },
    size: {
      sm: {
        base: 'ideasui-stepper--sm',
        indicator: 'text-xs [&_svg]:size-3.5',
        title: 'text-xs',
        description: 'text-[11px]',
      },
      md: {
        base: 'ideasui-stepper--md',
        indicator: 'text-xs [&_svg]:size-4',
        title: 'text-sm',
        description: 'text-xs',
      },
      lg: {
        base: 'ideasui-stepper--lg',
        indicator: 'text-sm [&_svg]:size-5',
        title: 'text-base',
        description: 'text-xs',
      },
    },
    color: COLOR_VARIANTS,
  },
  compoundVariants: [
    // Outline active step uses hollow accented ring instead of solid fill
    {
      variant: 'outline',
      color: 'primary',
      class: {
        indicator: 'data-[status=active]:bg-surface data-[status=active]:text-primary',
      },
    },
    {
      variant: 'outline',
      color: 'secondary',
      class: {
        indicator: 'data-[status=active]:bg-surface data-[status=active]:text-secondary',
      },
    },
    {
      variant: 'outline',
      color: 'success',
      class: {
        indicator: 'data-[status=active]:bg-surface data-[status=active]:text-success',
      },
    },
    {
      variant: 'outline',
      color: 'warning',
      class: {
        indicator: 'data-[status=active]:bg-surface data-[status=active]:text-warning',
      },
    },
    {
      variant: 'outline',
      color: 'danger',
      class: {
        indicator: 'data-[status=active]:bg-surface data-[status=active]:text-danger',
      },
    },
    {
      variant: 'outline',
      color: 'info',
      class: {
        indicator: 'data-[status=active]:bg-surface data-[status=active]:text-info',
      },
    },
    // Circular indicator dimensions apply ONLY to circular variants (never bar/dots)
    { variant: ['default', 'outline', 'solid'], size: 'sm', class: { indicator: 'size-7' } },
    { variant: ['default', 'outline', 'solid'], size: 'md', class: { indicator: 'size-8' } },
    { variant: ['default', 'outline', 'solid'], size: 'lg', class: { indicator: 'size-10' } },
    // Bar & dots avoid halo rings and square `size-*` conflicts for ultra-clean geometry
    {
      variant: 'bar',
      size: 'sm',
      class: {
        indicator:
          'h-1 w-full data-[status=active]:ring-0 data-[status=loading]:ring-0 data-[status=error]:ring-0',
      },
    },
    {
      variant: 'bar',
      size: 'md',
      class: {
        indicator:
          'h-1.5 w-full data-[status=active]:ring-0 data-[status=loading]:ring-0 data-[status=error]:ring-0',
      },
    },
    {
      variant: 'bar',
      size: 'lg',
      class: {
        indicator:
          'h-2 w-full data-[status=active]:ring-0 data-[status=loading]:ring-0 data-[status=error]:ring-0',
      },
    },
    { variant: 'dots', size: 'sm', class: { indicator: 'size-2' } },
    { variant: 'dots', size: 'md', class: { indicator: 'size-2.5' } },
    { variant: 'dots', size: 'lg', class: { indicator: 'size-3.5' } },
    {
      orientation: 'vertical',
      size: 'sm',
      class: { separator: 'start-[19px] top-[38px] bottom-[2px]', content: 'ms-[40px]' },
    },
    {
      orientation: 'vertical',
      size: 'lg',
      class: { separator: 'start-[25px] top-[50px] bottom-[2px]', content: 'ms-[52px]' },
    },
  ],
  defaultVariants: {
    orientation: 'horizontal',
    variant: 'default',
    size: 'md',
    color: 'primary',
  },
});

export type StepperVariants = VariantProps<typeof stepper>;
