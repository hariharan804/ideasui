import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * Modal recipe — reuses OKLCH surface & overlay tokens with clean opacity + transform animations.
 */
export const modal = tv({
  slots: {
    overlay: ['ideasui-modal__overlay fixed inset-0 z-[70] flex justify-center p-4 outline-none'],
    dialog: [
      'ideasui-modal__dialog bg-surface-overlay border-border-base text-content-primary',
      'relative flex w-full flex-col overflow-hidden rounded-2xl border shadow-xl outline-none',
    ],
    header: 'ideasui-modal__header flex flex-col gap-1 px-6 pt-5 pb-3',
    title: 'ideasui-modal__title text-content-primary pr-8 text-lg font-semibold leading-snug',
    description: 'ideasui-modal__description text-content-secondary text-sm leading-relaxed',
    body: 'ideasui-modal__body text-content-secondary px-6 py-3 text-sm leading-relaxed',
    footer: 'ideasui-modal__footer flex flex-wrap items-center gap-2 px-6 pt-3 pb-5',
    closeButton: [
      'ideasui-modal__close-button text-content-muted hover:bg-surface-muted hover:text-content-primary',
      'absolute top-4 right-4 inline-flex size-8 cursor-pointer items-center justify-center rounded-lg',
      'transition-colors duration-150 outline-none select-none [-webkit-tap-highlight-color:transparent]',
      'data-[focus-visible]:outline-border-focus data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2',
    ],
  },

  variants: {
    size: {
      xs: { dialog: 'max-w-xs' },
      sm: { dialog: 'max-w-sm' },
      md: { dialog: 'max-w-md' },
      lg: { dialog: 'max-w-lg' },
      xl: { dialog: 'max-w-xl' },
      '2xl': { dialog: 'max-w-2xl' },
      full: { dialog: 'h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)]' },
    },

    placement: {
      center: { overlay: 'items-center' },
      top: { overlay: 'items-start pt-12' },
      bottom: { overlay: 'items-end pb-8' },
    },

    backdrop: {
      opaque: { overlay: 'bg-neutral/45' },
      blur: { overlay: 'bg-neutral/35 backdrop-blur-sm' },
      transparent: { overlay: 'bg-transparent' },
    },

    scrollBehavior: {
      inside: {
        overlay: 'overflow-hidden',
        dialog: 'max-h-[calc(100dvh-2rem)]',
        body: 'overflow-y-auto',
      },
      outside: {
        overlay: 'overflow-y-auto',
      },
    },

    hasDivider: {
      true: {
        header: 'border-border-base border-b pb-4',
        footer: 'border-border-base border-t pt-4',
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
    size: 'md',
    placement: 'center',
    backdrop: 'opaque',
    scrollBehavior: 'inside',
    hasDivider: false,
    footerJustify: 'end',
  },
});

export type ModalVariants = VariantProps<typeof modal>;
export type ModalSlots = keyof ReturnType<typeof modal>;
export type ModalReturnType = ReturnType<typeof modal>;
