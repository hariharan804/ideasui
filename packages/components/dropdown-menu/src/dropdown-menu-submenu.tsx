'use client';

import type { DropdownMenuSubmenuProps } from './dropdown-menu.types';
import type { JSX } from 'react';

import {
  Menu as AriaMenu,
  MenuItem as AriaMenuItem,
  SubmenuTrigger as AriaSubmenuTrigger,
} from 'react-aria-components';
import { OverlayPositioner } from '@ideasui/overlay';
import { cn } from '@ideasui/utils';

import { useRequiredDropdownMenuContext } from './dropdown-menu-context';

function ChevronRightIcon({ className }: { readonly className?: string }): JSX.Element {
  return (
    <svg
      aria-hidden="true"
      className={cn('size-4', className)}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

/** Nested cascading submenu powered by React Aria `SubmenuTrigger` and `@ideasui/overlay`. */
export function DropdownMenuSubmenu({
  label,
  startContent,
  textValue,
  isDisabled = false,
  className,
  children,
}: DropdownMenuSubmenuProps): JSX.Element {
  const context = useRequiredDropdownMenuContext('DropdownMenuSubmenu');
  const resolvedTextValue = textValue ?? (typeof label === 'string' ? label : undefined);

  return (
    <AriaSubmenuTrigger>
      <AriaMenuItem
        className={cn(context.styles.item(), context.classNames?.item, className)}
        data-slot="dropdown-menu-submenu"
        isDisabled={isDisabled}
        textValue={resolvedTextValue}
      >
        {startContent}
        <span className={context.styles.itemContent()}>{label}</span>
        <ChevronRightIcon className={context.styles.submenuIcon()} />
      </AriaMenuItem>
      <OverlayPositioner
        className={cn(context.styles.popover(), context.classNames?.popover)}
        data-slot="dropdown-menu-content"
        isNonModal={context.isNonModal}
        layer="dropdown"
        offset={4}
        placement="end"
        shouldFlip={context.shouldFlip}
        style={{ zIndex: 95 }}
      >
        <AriaMenu className={cn(context.styles.menu(), context.classNames?.menu)}>
          {children}
        </AriaMenu>
      </OverlayPositioner>
    </AriaSubmenuTrigger>
  );
}

DropdownMenuSubmenu.displayName = 'IdeasUI.DropdownMenuSubmenu';
