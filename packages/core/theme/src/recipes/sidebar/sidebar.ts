import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * Sidebar recipe — collapsible, responsive navigation shell using OKLCH semantic tokens.
 */
export const sidebar = tv({
  slots: {
    provider: [
      'ideasui-sidebar__provider relative flex min-h-0 w-full',
      '[--sidebar-width:16rem] [--sidebar-width-icon:3.5rem] [--sidebar-width-mobile:18rem]',
    ],
    base: [
      'ideasui-sidebar group/sidebar bg-surface text-content-primary relative flex shrink-0 flex-col',
      'transition-[width,margin] duration-200 ease-decelerate overflow-hidden',
    ],
    header: [
      'ideasui-sidebar__header flex shrink-0 items-center gap-2 overflow-hidden px-3 py-3',
      'group-data-[collapsible=icon]/sidebar:group-data-[state=collapsed]/sidebar:justify-center group-data-[collapsible=icon]/sidebar:group-data-[state=collapsed]/sidebar:px-2',
    ],
    content:
      'ideasui-sidebar__content flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-2 py-2',
    footer: [
      'ideasui-sidebar__footer mt-auto flex shrink-0 items-center gap-2 overflow-hidden px-3 py-3',
      'group-data-[collapsible=icon]/sidebar:group-data-[state=collapsed]/sidebar:justify-center group-data-[collapsible=icon]/sidebar:group-data-[state=collapsed]/sidebar:px-2',
    ],
    group: 'ideasui-sidebar__group flex flex-col gap-1',
    groupLabel: [
      'ideasui-sidebar__group-label text-content-muted px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase truncate',
      'group-data-[collapsible=icon]/sidebar:group-data-[state=collapsed]/sidebar:hidden',
    ],
    menu: 'ideasui-sidebar__menu m-0 flex list-none flex-col gap-0.5 p-0',
    item: [
      'ideasui-sidebar__item text-content-secondary hover:bg-surface-muted hover:text-content-primary',
      'flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium no-underline',
      'transition-colors duration-150 outline-none select-none [-webkit-tap-highlight-color:transparent]',
      'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:-outline-offset-2',
      'disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45',
      'data-[active=true]:bg-primary-subtle data-[active=true]:text-primary',
      'group-data-[collapsible=icon]/sidebar:group-data-[state=collapsed]/sidebar:justify-center group-data-[collapsible=icon]/sidebar:group-data-[state=collapsed]/sidebar:px-0',
    ],
    itemLabel: [
      'ideasui-sidebar__item-label min-w-0 flex-1 truncate text-start',
      'group-data-[collapsible=icon]/sidebar:group-data-[state=collapsed]/sidebar:hidden',
    ],
    itemBadge: [
      'ideasui-sidebar__item-badge bg-surface-muted text-content-secondary ms-auto shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-semibold',
      'group-data-[collapsible=icon]/sidebar:group-data-[state=collapsed]/sidebar:hidden',
    ],
    submenuList: [
      'ideasui-sidebar__submenu-list border-border-base ms-4 flex flex-col gap-0.5 border-s ps-2 pt-0.5',
      'group-data-[collapsible=icon]/sidebar:group-data-[state=collapsed]/sidebar:hidden',
    ],
    trigger: [
      'ideasui-sidebar__trigger text-content-secondary hover:bg-surface-muted hover:text-content-primary',
      'inline-flex size-8 cursor-pointer items-center justify-center rounded-lg outline-none',
      'transition-colors duration-150 focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-2',
    ],
    rail: [
      'ideasui-sidebar__rail hover:bg-primary/25 absolute inset-y-0 z-10 w-1.5 cursor-col-resize border-0 bg-transparent p-0 transition-colors',
    ],
    separator: 'ideasui-sidebar__separator bg-border-base my-1 h-px w-full border-0',
    inset: 'ideasui-sidebar__inset bg-background flex min-w-0 flex-1 flex-col',
  },

  variants: {
    variant: {
      sidebar: { base: 'border-border-base' },
      floating: { base: 'border-border-base m-2 rounded-2xl border shadow-md' },
      inset: {
        base: 'bg-surface-subtle',
        inset: 'border-border-base m-2 rounded-2xl border bg-surface shadow-sm',
      },
    },

    side: {
      left: { rail: 'end-0' },
      right: { rail: 'start-0' },
    },

    collapsible: {
      icon: {},
      offcanvas: {},
      none: {},
    },
  },

  compoundVariants: [
    { variant: 'sidebar', side: 'left', class: { base: 'border-e' } },
    { variant: 'sidebar', side: 'right', class: { base: 'border-s' } },
  ],

  defaultVariants: {
    variant: 'sidebar',
    side: 'left',
    collapsible: 'icon',
  },
});

export type SidebarVariants = VariantProps<typeof sidebar>;
export type SidebarSlots = keyof ReturnType<typeof sidebar>;
export type SidebarReturnType = ReturnType<typeof sidebar>;
