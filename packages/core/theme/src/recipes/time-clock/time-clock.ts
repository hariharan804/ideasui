import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * Tailwind Variants recipe for `@ideasui/time-clock` (inline analog radial clock face).
 * Uses strictly semantic OKLCH tokens.
 */
export const timeClock = tv({
  slots: {
    base: [
      'ideasui-time-clock',
      'inline-flex flex-col items-center gap-4 rounded-2xl text-content-primary',
      'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-55',
    ],
    header: ['ideasui-time-clock__header', 'flex w-full items-center justify-center gap-2'],
    segments: ['ideasui-time-clock__segments', 'flex items-center gap-1'],
    segment: [
      'ideasui-time-clock__segment',
      'bg-surface-subtle text-content-secondary hover:bg-surface-muted inline-flex cursor-pointer items-center justify-center rounded-xl font-semibold tabular-nums transition-colors duration-150 select-none motion-reduce:transition-none',
      'data-[active=true]:bg-primary-subtle data-[active=true]:text-primary',
      'focus-visible:ring-border-focus/40 focus-visible:outline-none focus-visible:ring-2',
      'disabled:pointer-events-none disabled:opacity-50',
    ],
    colon: ['ideasui-time-clock__colon', 'text-content-muted font-bold select-none'],
    periodGroup: [
      'ideasui-time-clock__period',
      'border-border-base/70 bg-surface-subtle grid shrink-0 grid-rows-2 gap-0.5 rounded-xl border p-0.5',
    ],
    periodButton: [
      'ideasui-time-clock__period-button',
      'text-content-muted hover:text-content-primary inline-flex cursor-pointer items-center justify-center rounded-[9px] px-2.5 text-[11px] leading-none font-semibold tracking-wide transition-colors select-none motion-reduce:transition-none',
      'data-[active=true]:bg-primary-subtle data-[active=true]:text-primary',
      'focus-visible:ring-border-focus/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset',
      'disabled:pointer-events-none disabled:opacity-50',
    ],
    dial: [
      'ideasui-time-clock__dial',
      'bg-surface-subtle border-border-base/60 relative shrink-0 cursor-grab touch-none rounded-full border select-none active:cursor-grabbing',
      'focus-visible:ring-border-focus/40 focus-visible:outline-none focus-visible:ring-2',
    ],
    hand: [
      'ideasui-time-clock__hand',
      'stroke-primary transition-[stroke,stroke-width,opacity] duration-150 ease-out motion-reduce:transition-none',
      'data-[dragging=true]:transition-none',
    ],
    number: [
      'ideasui-time-clock__number',
      'text-content-primary pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 font-medium tabular-nums select-none',
      'data-[selected=true]:text-on-primary data-[selected=true]:font-semibold',
      'data-[inner=true]:text-content-secondary data-[inner=true]:text-[11px]',
      'data-[inner=true]:data-[selected=true]:text-on-primary',
      'data-[disabled=true]:text-content-muted/35',
    ],
    footer: [
      'ideasui-time-clock__footer',
      'border-border-base flex w-full items-center justify-between gap-2 border-t pt-2.5 text-xs',
    ],
    nowButton: [
      'ideasui-time-clock__now-button',
      'text-primary hover:text-primary/80 cursor-pointer font-semibold transition-colors motion-reduce:transition-none',
      'focus-visible:ring-border-focus/40 rounded focus-visible:outline-none focus-visible:ring-2',
    ],
    viewLabel: [
      'ideasui-time-clock__view-label',
      'text-content-muted text-[11px] font-medium tracking-wide uppercase',
    ],
  },
  variants: {
    variant: {
      bordered: {
        base: 'border-border-base bg-surface border shadow-xs',
      },
      surface: {
        base: 'bg-surface-subtle/60 border border-transparent',
      },
      shadow: {
        base: 'border-border-base/60 bg-surface border shadow-lg',
      },
      flat: {
        base: 'border border-transparent bg-transparent p-0',
      },
    },
    size: {
      sm: {
        base: 'p-3',
        segment: 'h-10 min-w-[46px] px-2 text-xl',
        colon: 'text-xl',
        periodGroup: 'h-10',
        periodButton: 'px-2 text-[10px]',
        dial: 'size-[200px]',
        number: 'text-[11px]',
      },
      md: {
        base: 'p-4',
        segment: 'h-12 min-w-[54px] px-2.5 text-2xl',
        colon: 'text-2xl',
        periodGroup: 'h-12',
        periodButton: 'px-2.5 text-[11px]',
        dial: 'size-[240px]',
        number: 'text-xs',
      },
      lg: {
        base: 'p-5',
        segment: 'h-14 min-w-[62px] px-3 text-3xl',
        colon: 'text-3xl',
        periodGroup: 'h-14',
        periodButton: 'px-3 text-xs',
        dial: 'size-[288px]',
        number: 'text-sm',
      },
    },
  },
  defaultVariants: {
    variant: 'bordered',
    size: 'md',
  },
});

export type TimeClockVariantProps = VariantProps<typeof timeClock>;
export type TimeClockReturnType = ReturnType<typeof timeClock>;
