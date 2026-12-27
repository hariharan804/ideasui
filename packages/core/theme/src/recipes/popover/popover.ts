import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

export const popover = tv({
  slots: {
    content: [
      'ideasui-popover__content bg-surface-overlay border-border-base text-content-primary z-[65] rounded-xl border shadow-lg outline-none',
    ],
    dialog: 'ideasui-popover__dialog relative flex flex-col outline-none',
    arrow: 'ideasui-popover__arrow',
    header: 'ideasui-popover__header flex flex-col gap-1 px-4 pt-3.5 pb-2',
    title: 'ideasui-popover__title text-content-primary pe-7 text-sm font-semibold leading-snug',
    description: 'ideasui-popover__description text-content-secondary text-xs leading-relaxed',
    body: 'ideasui-popover__body text-content-secondary px-4 py-2.5 text-sm leading-relaxed',
    footer: 'ideasui-popover__footer flex flex-wrap items-center gap-2 px-4 pt-2 pb-3.5',
    closeButton: [
      'ideasui-popover__close-button text-content-muted hover:bg-surface-muted hover:text-content-primary',
      'absolute end-2.5 top-2.5 inline-flex size-7 cursor-pointer items-center justify-center rounded-md',
      'transition-colors duration-150 outline-none select-none [-webkit-tap-highlight-color:transparent]',
      'data-[focus-visible]:outline-border-focus data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2',
    ],
  },

  variants: {
    size: {
      auto: { content: 'w-auto' },
      xs: { content: 'w-56' },
      sm: { content: 'w-72' },
      md: { content: 'w-80' },
      lg: { content: 'w-96' },
    },
    hasDivider: {
      true: {
        header: 'border-border-base border-b pb-2.5',
        footer: 'border-border-base border-t pt-2.5',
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
