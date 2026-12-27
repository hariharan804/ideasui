'use client';

import type { SidebarItemConfig, SidebarProps } from './sidebar.types';
import type { JSX, Key } from 'react';

import { forwardRef, useMemo } from 'react';
import { sidebar as sidebarRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { useSidebar } from './sidebar-context';
import {
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarItem,
  SidebarMenu,
  SidebarRail,
  SidebarSeparator,
  SidebarSubmenu,
  SidebarTrigger,
} from './sidebar-parts';
import { SidebarProvider } from './sidebar-provider';

function renderShorthandItems(
  items: readonly SidebarItemConfig[],
  activeKey: Key | undefined,
  onNavigate: ((key: Key) => void) | undefined,
): JSX.Element[] {
  return items.map((item) => {
    if (item.children && item.children.length > 0) {
      return (
        <SidebarSubmenu key={item.id} icon={item.icon} label={item.label}>
          {renderShorthandItems(item.children, activeKey, onNavigate)}
        </SidebarSubmenu>
      );
    }

    return (
      <SidebarItem
        key={item.id}
        badge={item.badge}
        href={item.href}
        icon={item.icon}
        isActive={activeKey !== undefined && activeKey === item.id}
        isDisabled={item.isDisabled}
        onClick={onNavigate ? () => onNavigate(item.id) : undefined}
      >
        {item.label}
      </SidebarItem>
    );
  });
}

/**
 * Sidebar provides a collapsible, responsive navigation shell for dashboards and apps.
 * Supports both Single Component (Shorthand) (`items`, `header`, `footer`) and Compound APIs.
 */
const SidebarBase = forwardRef<HTMLElement, SidebarProps>((props, reference): JSX.Element => {
  const {
    side = 'left',
    variant = 'sidebar',
    collapsible = 'icon',
    header,
    footer,
    items,
    activeKey,
    onNavigate,
    'aria-label': ariaLabel = 'Sidebar navigation',
    classNames,
    className,
    children,
    ...rest
  } = props;

  const { isCollapsed } = useSidebar();
  const styles = useMemo(
    () => sidebarRecipe({ variant, side, collapsible }),
    [variant, side, collapsible],
  );
  const state = isCollapsed && collapsible !== 'none' ? 'collapsed' : 'expanded';
  const renderedItems = useMemo(
    () => (items === undefined ? null : renderShorthandItems(items, activeKey, onNavigate)),
    [items, activeKey, onNavigate],
  );
  const isShorthand = items !== undefined;

  return (
    <aside
      {...rest}
      ref={reference}
      aria-label={ariaLabel}
      className={cn(styles.base(), classNames?.base, className)}
      data-collapsible={collapsible}
      data-side={side}
      data-slot="sidebar"
      data-state={state}
      data-variant={variant}
    >
      {isShorthand ? (
        <>
          {header === undefined ? null : (
            <SidebarHeader className={classNames?.header}>{header}</SidebarHeader>
          )}
          <SidebarContent aria-label={ariaLabel} className={classNames?.content}>
            <SidebarGroup className={classNames?.group}>
              <SidebarMenu className={classNames?.menu}>{renderedItems}</SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
          {footer === undefined ? null : (
            <SidebarFooter className={classNames?.footer}>{footer}</SidebarFooter>
          )}
          {collapsible === 'none' ? null : <SidebarRail className={classNames?.rail} />}
        </>
      ) : (
        children
      )}
    </aside>
  );
});

SidebarBase.displayName = 'IdeasUI.Sidebar';

export type SidebarComponent = typeof SidebarBase & {
  Provider: typeof SidebarProvider;
  Header: typeof SidebarHeader;
  Content: typeof SidebarContent;
  Footer: typeof SidebarFooter;
  Group: typeof SidebarGroup;
  GroupLabel: typeof SidebarGroupLabel;
  Menu: typeof SidebarMenu;
  Item: typeof SidebarItem;
  Submenu: typeof SidebarSubmenu;
  Trigger: typeof SidebarTrigger;
  Rail: typeof SidebarRail;
  Separator: typeof SidebarSeparator;
  Inset: typeof SidebarInset;
};

export const Sidebar = SidebarBase as SidebarComponent;

Sidebar.Provider = SidebarProvider;
Sidebar.Header = SidebarHeader;
Sidebar.Content = SidebarContent;
Sidebar.Footer = SidebarFooter;
Sidebar.Group = SidebarGroup;
Sidebar.GroupLabel = SidebarGroupLabel;
Sidebar.Menu = SidebarMenu;
Sidebar.Item = SidebarItem;
Sidebar.Submenu = SidebarSubmenu;
Sidebar.Trigger = SidebarTrigger;
Sidebar.Rail = SidebarRail;
Sidebar.Separator = SidebarSeparator;
Sidebar.Inset = SidebarInset;
