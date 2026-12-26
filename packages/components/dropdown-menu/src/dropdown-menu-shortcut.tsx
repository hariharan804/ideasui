'use client';

import type { DropdownMenuShortcutProps } from './dropdown-menu.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useRequiredDropdownMenuContext } from './dropdown-menu-context';

/** Trailing keyboard shortcut hint rendered inside a `DropdownMenuItem`. */
export const DropdownMenuShortcut = forwardRef<HTMLElement, DropdownMenuShortcutProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const context = useRequiredDropdownMenuContext('DropdownMenuShortcut');

    return (
      <kbd
        {...rest}
        ref={reference}
        className={cn(context.styles.shortcut(), context.classNames?.shortcut, className)}
        data-slot="dropdown-menu-shortcut"
      >
        {children}
      </kbd>
    );
  },
);

DropdownMenuShortcut.displayName = 'IdeasUI.DropdownMenuShortcut';
