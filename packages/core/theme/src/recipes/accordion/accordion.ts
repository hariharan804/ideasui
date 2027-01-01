import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * Accordion recipe — maps compound Accordion slots to BEM and Tailwind CSS v4 OKLCH tokens.
 * Uses `data-[focus-visible]` and GPU-friendly transform transitions to avoid flicker/jank.
 */
export const accordion = tv({
  slots: {
    base: 'ideasui-accordion flex w-full flex-col',
    item: 'ideasui-accordion__item group/item flex flex-col',
    trigger: [
      'ideasui-accordion__trigger flex w-full cursor-pointer items-center justify-between gap-3 text-left font-medium',
      'text-content-primary outline-none select-none [-webkit-tap-highlight-color:transparent]',
      'hover:bg-surface-subtle transition-colors duration-150',
      'data-[focus-visible]:outline-border-focus data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-[-2px]',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      'disabled:pointer-events-none disabled:opacity-50',
    ],
    indicator: [
      'ideasui-accordion__indicator text-content-secondary inline-flex shrink-0 origin-center items-center justify-center',
      'transition-transform duration-200 ease-decelerate will-change-transform group-data-[expanded]/item:rotate-180',
    ],
    content: [
      'ideasui-accordion__content grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-250 ease-decelerate',
      'group-data-[expanded]/item:grid-rows-[1fr] group-data-[expanded]/item:opacity-100',
    ],
    contentInner: 'ideasui-accordion__content-inner text-content-secondary text-sm leading-relaxed',
  },

  variants: {
    variant: {
      default: {
        base: 'ideasui-accordion--default divide-border-base divide-y',
      },
      bordered: {
        base: 'ideasui-accordion--bordered border-border-base divide-border-base divide-y overflow-hidden rounded-xl border',
      },
      splitted: {
        base: 'ideasui-accordion--splitted gap-3',
        item: 'border-border-base bg-surface overflow-hidden rounded-xl border',
      },
      shadow: {
        base: 'ideasui-accordion--shadow gap-3',
        item: 'border-border-base bg-surface overflow-hidden rounded-xl border shadow-sm',
      },
    },

    size: {
      sm: {
        trigger: 'px-4 py-3 text-sm',
        contentInner: 'px-4 pt-2 pb-3.5 text-xs',
      },
      md: {
        trigger: 'px-5 py-4 text-sm',
        contentInner: 'px-5 pt-3 pb-4 text-sm',
      },
      lg: {
        trigger: 'px-6 py-5 text-base',
        contentInner: 'px-6 pt-3.5 pb-5 text-sm',
      },
    },

    hideDividers: {
      true: {
        base: 'divide-y-0',
      },
    },
  },

  defaultVariants: {
    variant: 'default',
    size: 'md',
    hideDividers: false,
  },
});

export type AccordionVariants = VariantProps<typeof accordion>;
export type AccordionSlots = keyof ReturnType<typeof accordion>;
export type AccordionReturnType = ReturnType<typeof accordion>;
