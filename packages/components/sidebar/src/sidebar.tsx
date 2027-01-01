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
  itemSlotProps?: NonNullable<SidebarProps['slotProps']>['item'],
): JSX.Element[] {
  return items.map((item) => {
    if (item.children && item.children.length > 0) {
      return (
        <SidebarSubmenu key={item.id} icon={item.icon} label={item.label}>
          {renderShorthandItems(item.children, activeKey, onNavigate, itemSlotProps)}
        </SidebarSubmenu>
      );
    }

    return (
      <SidebarItem
        key={item.id}
        {...itemSlotProps}
        badge={item.badge}
        href={item.href}
        icon={item.icon}
        isActive={activeKey !== undefined && activeKey === item.id}
        isDisabled={item.isDisabled}
        onClick={onNavigate ? () => onNavigate(item.id) : itemSlotProps?.onClick}
      >
        {item.label}
      </SidebarItem>
    );
  });
}

function renderSidebarEdge<T extends { readonly className?: string }>(
  slotProps: T | undefined,
  baseClassName: string | undefined,
  content: SidebarProps['header'],
  Component: typeof SidebarHeader,
): JSX.Element | null {
  if (content === undefined) {
    return null;
  }

  return (
    <Component {...slotProps} className={cn(baseClassName, slotProps?.className)}>
      {content}
    </Component>
  );
}

function SidebarShorthandContent(options: {
  readonly header?: SidebarProps['header'];
  readonly footer?: SidebarProps['footer'];
  readonly ariaLabel: string;
  readonly collapsible: NonNullable<SidebarProps['collapsible']>;
  readonly classNames?: NonNullable<SidebarProps['classNames']>;
  readonly slotProps?: NonNullable<SidebarProps['slotProps']>;
  readonly renderedItems: JSX.Element[] | null;
}): JSX.Element {
  const { header, footer, ariaLabel, collapsible, classNames, slotProps, renderedItems } = options;

  return (
    <>
      {renderSidebarEdge(slotProps?.header, classNames?.header, header, SidebarHeader)}
      <SidebarContent
        aria-label={ariaLabel}
        {...slotProps?.content}
        className={cn(classNames?.content, slotProps?.content?.className)}
      >
        <SidebarGroup
          {...slotProps?.group}
          className={cn(classNames?.group, slotProps?.group?.className)}
        >
          <SidebarMenu
            {...slotProps?.menu}
            className={cn(classNames?.menu, slotProps?.menu?.className)}
          >
            {renderedItems}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      {renderSidebarEdge(slotProps?.footer, classNames?.footer, footer, SidebarFooter)}
      {collapsible === 'none' ? null : (
        <SidebarRail
          {...slotProps?.rail}
          className={cn(classNames?.rail, slotProps?.rail?.className)}
        />
      )}
    </>
  );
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
    slotProps,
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
    () =>
      items === undefined
        ? null
        : renderShorthandItems(items, activeKey, onNavigate, slotProps?.item),
    [items, activeKey, onNavigate, slotProps?.item],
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
        <SidebarShorthandContent
          ariaLabel={ariaLabel}
          classNames={classNames}
          collapsible={collapsible}
          footer={footer}
          header={header}
          renderedItems={renderedItems}
          slotProps={slotProps}
        />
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
