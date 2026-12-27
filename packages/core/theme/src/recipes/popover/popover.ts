import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * Popover recipe — reuses OKLCH overlay & semantic tokens with smooth directional animations.
 */
export const popover = tv({
  slots: {
    content: [
      'ideasui-popover__content bg-surface-overlay border-border-base text-content-primary',
      'rounded-2xl border shadow-xl outline-none',
    ],
    dialog: 'ideasui-popover__dialog relative flex flex-col outline-none',
    arrow: 'ideasui-popover__arrow',
    header: 'ideasui-popover__header flex flex-col gap-0.5 px-4 pt-4 pb-2',
    title: 'ideasui-popover__title text-content-primary pr-6 text-sm font-semibold leading-snug',
    description: 'ideasui-popover__description text-content-secondary text-xs leading-relaxed',
    body: 'ideasui-popover__body text-content-secondary px-4 py-3 text-sm leading-relaxed',
    footer: 'ideasui-popover__footer flex flex-wrap items-center gap-2 px-4 pt-2 pb-4',
    closeButton: [
      'ideasui-popover__close-button text-content-muted hover:bg-surface-muted hover:text-content-primary',
      'absolute top-3 right-3 inline-flex size-7 cursor-pointer items-center justify-center rounded-lg',
      'transition-colors duration-150 outline-none select-none [-webkit-tap-highlight-color:transparent]',
      'data-[focus-visible]:outline-border-focus data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2',
    ],
  },

  variants: {
    size: {
      auto: { content: 'w-auto max-w-[calc(100vw-2rem)]' },
      xs: { content: 'w-56 max-w-[calc(100vw-2rem)]' },
      sm: { content: 'w-72 max-w-[calc(100vw-2rem)]' },
      md: { content: 'w-80 max-w-[calc(100vw-2rem)]' },
      lg: { content: 'w-96 max-w-[calc(100vw-2rem)]' },
    },

    hasDivider: {
      true: {
        header: 'border-border-base border-b pb-3',
        footer: 'border-border-base border-t pt-3',
      },
    },

    footerJustify: {
      start: { footer: 'justify-start' },
      center: { footer: 'justify-center' },
      end: { footer: 'justify-end' },
      between: { footer: 'justify-between' },
    },
  },

  defaultVariants: {
    size: 'sm',
    hasDivider: false,
    footerJustify: 'end',
  },
});

export type PopoverVariants = VariantProps<typeof popover>;
export type PopoverSlots = keyof ReturnType<typeof popover>;
export type PopoverReturnType = ReturnType<typeof popover>;
