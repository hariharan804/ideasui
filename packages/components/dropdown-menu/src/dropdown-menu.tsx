'use client';

import type { DropdownMenuItemConfig, DropdownMenuProps } from './dropdown-menu.types';
import type { JSX } from 'react';

import { Fragment, useMemo } from 'react';
import { MenuTrigger as AriaMenuTrigger } from 'react-aria-components';
import { dropdownMenu as dropdownMenuRecipe } from '@ideasui/theme/recipes';

import { DropdownMenuContent } from './dropdown-menu-content';
import { DropdownMenuContext } from './dropdown-menu-context';
import { DropdownMenuItem } from './dropdown-menu-item';
import {
  DropdownMenuLabel,
  DropdownMenuSection,
  DropdownMenuSeparator,
} from './dropdown-menu-sections';
import { DropdownMenuShortcut } from './dropdown-menu-shortcut';
import { DropdownMenuSubmenu } from './dropdown-menu-submenu';
import { DropdownMenuTrigger } from './dropdown-menu-trigger';

function renderShorthandItems(items: readonly DropdownMenuItemConfig[]): JSX.Element[] {
  return items.map((item) => (
    <Fragment key={item.id}>
      {item.children && item.children.length > 0 ? (
        <DropdownMenuSubmenu
          isDisabled={item.isDisabled}
          label={item.label}
          startContent={item.startContent}
        >
          {renderShorthandItems(item.children)}
        </DropdownMenuSubmenu>
      ) : (
        <DropdownMenuItem
          color={item.color}
          description={item.description}
          endContent={item.endContent}
          href={item.href}
          id={item.id}
          isDisabled={item.isDisabled}
          shortcut={item.shortcut}
          startContent={item.startContent}
        >
          {item.label}
        </DropdownMenuItem>
      )}
      {item.hasSeparatorAfter ? <DropdownMenuSeparator /> : null}
    </Fragment>
  ));
}

/**
 * DropdownMenu displays contextual actions, links, or selectable options anchored to a trigger.
 * Built on `@ideasui/overlay` and React Aria `MenuTrigger` / `Menu`.
 * Supports both Compound (`DropdownMenu.Trigger`, `.Content`, `.Item`) and Single Component (Shorthand) APIs.
 */
function DropdownMenuBase(props: DropdownMenuProps): JSX.Element {
  const {
    isOpen,
    defaultOpen = false,
    onOpenChange,
    trigger,
    items,
    placement = 'bottom start',
    shouldFlip = true,
    offset = 6,
    size = 'md',
    selectionMode = 'none',
    selectedKeys,
    defaultSelectedKeys,
    onSelectionChange,
    onAction,
    closeOnSelect,
    isNonModal = true,
    classNames,
    className,
    style,
    children,
  } = props;

  const styles = useMemo(() => dropdownMenuRecipe({ size }), [size]);

  const contextValue = useMemo(
    () => ({
      size,
      placement,
      shouldFlip,
      offset,
      isNonModal,
      selectionMode,
      selectedKeys,
      defaultSelectedKeys,
      onSelectionChange,
      onAction,
      closeOnSelect,
      styles,
      classNames,
    }),
    [
      size,
      placement,
      shouldFlip,
      offset,
      isNonModal,
      selectionMode,
      selectedKeys,
      defaultSelectedKeys,
      onSelectionChange,
      onAction,
      closeOnSelect,
      styles,
      classNames,
    ],
  );

  const isShorthand = trigger !== undefined && items !== undefined;

  return (
    <DropdownMenuContext.Provider value={contextValue}>
      <AriaMenuTrigger defaultOpen={defaultOpen} isOpen={isOpen} onOpenChange={onOpenChange}>
        {isShorthand ? (
          <>
            <DropdownMenuTrigger>{trigger}</DropdownMenuTrigger>
            <DropdownMenuContent className={className} style={style}>
              {renderShorthandItems(items)}
            </DropdownMenuContent>
          </>
        ) : (
          children
        )}
      </AriaMenuTrigger>
    </DropdownMenuContext.Provider>
  );
}

DropdownMenuBase.displayName = 'IdeasUI.DropdownMenu';

export type DropdownMenuComponent = typeof DropdownMenuBase & {
  Trigger: typeof DropdownMenuTrigger;
  Content: typeof DropdownMenuContent;
  Item: typeof DropdownMenuItem;
  Section: typeof DropdownMenuSection;
  Label: typeof DropdownMenuLabel;
  Separator: typeof DropdownMenuSeparator;
  Shortcut: typeof DropdownMenuShortcut;
  Submenu: typeof DropdownMenuSubmenu;
};

export const DropdownMenu = DropdownMenuBase as DropdownMenuComponent;

DropdownMenu.Trigger = DropdownMenuTrigger;
DropdownMenu.Content = DropdownMenuContent;
DropdownMenu.Item = DropdownMenuItem;
DropdownMenu.Section = DropdownMenuSection;
DropdownMenu.Label = DropdownMenuLabel;
DropdownMenu.Separator = DropdownMenuSeparator;
DropdownMenu.Shortcut = DropdownMenuShortcut;
DropdownMenu.Submenu = DropdownMenuSubmenu;
