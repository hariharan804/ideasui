'use client';

import type { DropdownMenuItemProps } from './dropdown-menu.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { MenuItem as AriaMenuItem } from 'react-aria-components';
import { dropdownMenu as dropdownMenuRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { useRequiredDropdownMenuContext } from './dropdown-menu-context';
import { DropdownMenuShortcut } from './dropdown-menu-shortcut';

function CheckIcon({ className }: { readonly className?: string }): JSX.Element {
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
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/**
 * Interactive item inside `DropdownMenuContent`. Supports actions, links, selection checkmarks,
 * icons, helper descriptions, semantic colors, and keyboard shortcuts.
 */
export const DropdownMenuItem = forwardRef<HTMLDivElement, DropdownMenuItemProps>(
  (
    {
      id,
      textValue,
      description,
      startContent,
      endContent,
      shortcut,
      color = 'default',
      href,
      isDisabled = false,
      onAction,
      className,
      children,
    },
    reference,
  ): JSX.Element => {
    const context = useRequiredDropdownMenuContext('DropdownMenuItem');
    const itemStyles =
      color === 'default' ? context.styles : dropdownMenuRecipe({ size: context.size, color });
    const resolvedTextValue = textValue ?? (typeof children === 'string' ? children : undefined);

    return (
      <AriaMenuItem
        ref={reference}
        className={cn(itemStyles.item(), context.classNames?.item, className)}
        data-slot="dropdown-menu-item"
        {...(href === undefined ? {} : { href })}
        id={id}
        isDisabled={isDisabled}
        textValue={resolvedTextValue}
        onAction={onAction}
      >
        {({ isSelected, selectionMode }) => (
          <>
            {startContent}
            <span className={context.styles.itemContent()}>
              <span>{children}</span>
              {description === undefined ? null : (
                <span className={cn(context.styles.description(), context.classNames?.description)}>
                  {description}
                </span>
              )}
            </span>
            {shortcut === undefined ? null : (
              <DropdownMenuShortcut>{shortcut}</DropdownMenuShortcut>
            )}
            {endContent}
            {selectionMode !== 'none' && isSelected ? (
              <CheckIcon className={context.styles.checkIcon()} />
            ) : null}
          </>
        )}
      </AriaMenuItem>
    );
  },
);

DropdownMenuItem.displayName = 'IdeasUI.DropdownMenuItem';
