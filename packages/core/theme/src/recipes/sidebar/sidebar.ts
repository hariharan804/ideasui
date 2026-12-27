import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

export const sidebar = tv({
  slots: {
    base: [
      'ideasui-sidebar bg-surface border-border-base text-content-primary',
      'relative flex h-full shrink-0 flex-col transition-[width] duration-200 ease-out',
      'w-64 data-[collapsed=true]:w-16',
    ],
    header:
      'ideasui-sidebar__header border-border-base flex shrink-0 items-center gap-2 overflow-hidden border-b px-4 py-3 group-data-[collapsed=true]:justify-center group-data-[collapsed=true]:px-2',
    content: 'ideasui-sidebar__content flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-3',
    footer:
      'ideasui-sidebar__footer border-border-base flex shrink-0 items-center gap-2 overflow-hidden border-t px-4 py-3 group-data-[collapsed=true]:justify-center group-data-[collapsed=true]:px-2',
    group: 'ideasui-sidebar__group flex flex-col gap-1',
    groupLabel:
      'ideasui-sidebar__group-label text-content-muted px-2.5 py-1 text-xs font-semibold uppercase tracking-wide group-data-[collapsed=true]:hidden',
    menu: 'ideasui-sidebar__menu flex flex-col gap-0.5',
    item: [
      'ideasui-sidebar__item text-content-secondary flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium',
      'transition-colors duration-150 outline-none select-none [-webkit-tap-highlight-color:transparent]',
      'hover:bg-surface-muted hover:text-content-primary',
      'data-[active=true]:bg-primary-subtle data-[active=true]:text-primary',
      'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-2',
      'disabled:pointer-events-none disabled:opacity-45',
      'group-data-[collapsed=true]:justify-center group-data-[collapsed=true]:px-0',
    ],
    separator: 'ideasui-sidebar__separator border-border-base my-2 border-t',
    rail: [
      'ideasui-sidebar__rail absolute inset-y-0 end-0 w-1.5 cursor-col-resize bg-transparent transition-colors',
      'hover:bg-primary/25',
    ],
  },

  variants: {
    side: {
      left: { base: 'border-e' },
      right: { base: 'order-last border-s' },
    },
    variant: {
      sidebar: {},
      floating: { base: 'm-2 rounded-xl border shadow-md' },
      inset: { base: 'bg-surface-subtle border-0' },
    },
    collapsible: {
      offcanvas: {
        base: 'data-[collapsed=true]:w-0 data-[collapsed=true]:overflow-hidden data-[collapsed=true]:border-0',
      },
      icon: {},
      none: {},
    },
  },

  defaultVariants: {
    side: 'left',
    variant: 'sidebar',
    collapsible: 'icon',
  },
});

export type SidebarVariants = VariantProps<typeof sidebar>;
export type SidebarSlots = keyof ReturnType<typeof sidebar>;
export type SidebarReturnType = ReturnType<typeof sidebar>;
