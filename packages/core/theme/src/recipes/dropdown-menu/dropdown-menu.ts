import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * DropdownMenu recipe — reuses OKLCH overlay & semantic tokens with smooth entrance animations.
 */
export const dropdownMenu = tv({
  slots: {
    popover: [
      'ideasui-dropdown-menu__popover bg-surface-overlay border-border-base text-content-primary',
      'min-w-[12rem] overflow-hidden rounded-xl border p-1 shadow-lg outline-none',
    ],
    menu: [
      'ideasui-dropdown-menu__menu max-h-80 overflow-y-auto outline-none',
      'flex flex-col gap-0.5',
    ],
    section: 'ideasui-dropdown-menu__section flex flex-col gap-0.5',
    label: [
      'ideasui-dropdown-menu__label text-content-muted select-none',
      'px-2.5 pt-2 pb-1 text-xs font-semibold tracking-wide',
    ],
    item: [
      'ideasui-dropdown-menu__item text-content-primary relative flex cursor-pointer items-center gap-2 rounded-lg outline-none select-none',
      '[-webkit-tap-highlight-color:transparent]',
      'data-[focused]:bg-surface-muted data-[hovered]:bg-surface-muted',
      'data-[focus-visible]:outline-border-focus data-[focus-visible]:outline-2 data-[focus-visible]:-outline-offset-2',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
    ],
    itemContent: 'ideasui-dropdown-menu__item-content flex min-w-0 flex-1 flex-col',
    description: 'ideasui-dropdown-menu__description text-content-muted truncate text-xs',
    shortcut: [
      'ideasui-dropdown-menu__shortcut text-content-muted ml-auto shrink-0 font-mono text-[11px]',
      'tracking-widest',
    ],
    separator: 'ideasui-dropdown-menu__separator bg-border-base my-1 h-px border-0',
    checkIcon: 'ideasui-dropdown-menu__check-icon text-primary ml-auto shrink-0',
    submenuIcon: 'ideasui-dropdown-menu__submenu-icon text-content-muted ml-auto shrink-0',
  },

  variants: {
    size: {
      sm: { item: 'px-2 py-1.5 text-xs', label: 'px-2 pt-1.5 pb-0.5 text-[11px]' },
      md: { item: 'px-2.5 py-2 text-sm', label: 'px-2.5 pt-2 pb-1 text-xs' },
      lg: { item: 'px-3 py-2.5 text-base', label: 'px-3 pt-2.5 pb-1 text-xs' },
    },

    color: {
      default: {},
      primary: {
        item: 'text-primary data-[focused]:bg-primary-subtle data-[hovered]:bg-primary-subtle',
      },
      success: {
        item: 'text-success data-[focused]:bg-success-subtle data-[hovered]:bg-success-subtle',
      },
      warning: {
        item: 'text-warning data-[focused]:bg-warning-subtle data-[hovered]:bg-warning-subtle',
      },
      danger: {
        item: 'text-danger data-[focused]:bg-danger-subtle data-[hovered]:bg-danger-subtle',
      },
    },
  },

  defaultVariants: {
    size: 'md',
    color: 'default',
  },
});

export type DropdownMenuVariants = VariantProps<typeof dropdownMenu>;
export type DropdownMenuSlots = keyof ReturnType<typeof dropdownMenu>;
export type DropdownMenuReturnType = ReturnType<typeof dropdownMenu>;
