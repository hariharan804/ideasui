'use client';

import type {
  SidebarItemProps,
  SidebarMenuProps,
  SidebarSectionProps,
  SidebarSeparatorProps,
  SidebarSubmenuProps,
  SidebarTriggerProps,
} from './sidebar.types';
import type { JSX } from 'react';

import { forwardRef, useId, useState } from 'react';
import { cn } from '@ideasui/utils';

import { useSidebar } from './sidebar-context';

/** Pinned top header region inside `Sidebar`. */
export const SidebarHeader = forwardRef<HTMLDivElement, SidebarSectionProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const { styles } = useSidebar();

    return (
      <div
        {...rest}
        ref={reference}
        className={cn(styles.header(), className)}
        data-slot="sidebar-header"
      >
        {children}
      </div>
    );
  },
);

SidebarHeader.displayName = 'IdeasUI.SidebarHeader';

/** Scrollable navigation container inside `Sidebar`. */
export const SidebarContent = forwardRef<HTMLElement, SidebarSectionProps>(
  (
    { className, children, 'aria-label': ariaLabel = 'Sidebar navigation', ...rest },
    reference,
  ): JSX.Element => {
    const { styles } = useSidebar();

    return (
      <nav
        {...rest}
        ref={reference}
        aria-label={ariaLabel}
        className={cn(styles.content(), className)}
        data-slot="sidebar-content"
      >
        {children}
      </nav>
    );
  },
);

SidebarContent.displayName = 'IdeasUI.SidebarContent';

/** Pinned bottom footer region inside `Sidebar`. */
export const SidebarFooter = forwardRef<HTMLDivElement, SidebarSectionProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const { styles } = useSidebar();

    return (
      <div
        {...rest}
        ref={reference}
        className={cn(styles.footer(), className)}
        data-slot="sidebar-footer"
      >
        {children}
      </div>
    );
  },
);

SidebarFooter.displayName = 'IdeasUI.SidebarFooter';

/** Groups related navigation items inside `SidebarContent`. */
export const SidebarGroup = forwardRef<HTMLDivElement, SidebarSectionProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const { styles } = useSidebar();

    return (
      <div
        {...rest}
        ref={reference}
        className={cn(styles.group(), className)}
        data-slot="sidebar-group"
      >
        {children}
      </div>
    );
  },
);

SidebarGroup.displayName = 'IdeasUI.SidebarGroup';

/** Non-interactive section label (auto-hidden in collapsed `icon` mode). */
export const SidebarGroupLabel = forwardRef<HTMLDivElement, SidebarSectionProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const { styles } = useSidebar();

    return (
      <div
        {...rest}
        ref={reference}
        className={cn(styles.groupLabel(), className)}
        data-slot="sidebar-group-label"
      >
        {children}
      </div>
    );
  },
);

SidebarGroupLabel.displayName = 'IdeasUI.SidebarGroupLabel';

/** Semantic `<ul>` navigation list inside `SidebarGroup`. */
export const SidebarMenu = forwardRef<HTMLUListElement, SidebarMenuProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const { styles } = useSidebar();

    return (
      <ul
        {...rest}
        ref={reference}
        className={cn(styles.menu(), className)}
        data-slot="sidebar-menu"
      >
        {children}
      </ul>
    );
  },
);

SidebarMenu.displayName = 'IdeasUI.SidebarMenu';

/** Navigation item rendering `<a>` when `href` is provided or `<button>` otherwise. */
export const SidebarItem = forwardRef<HTMLLIElement, SidebarItemProps>(
  (
    {
      icon,
      badge,
      isActive = false,
      isDisabled = false,
      href,
      'aria-label': ariaLabel,
      onClick,
      className,
      children,
      linkProps,
      buttonProps,
    },
    reference,
  ): JSX.Element => {
    const { styles, isCollapsed } = useSidebar();
    const fallbackLabel = typeof children === 'string' ? children : undefined;
    const resolvedAriaLabel = ariaLabel ?? fallbackLabel;
    const collapsedTitle = isCollapsed ? resolvedAriaLabel : undefined;

    const content = (
      <>
        {icon ? <span className="inline-flex shrink-0">{icon}</span> : null}
        <span className={styles.itemLabel()}>{children}</span>
        {badge === undefined ? null : <span className={styles.itemBadge()}>{badge}</span>}
      </>
    );

    if (href !== undefined && !isDisabled) {
      return (
        <li ref={reference}>
          <a
            {...linkProps}
            aria-current={isActive ? 'page' : undefined}
            aria-label={resolvedAriaLabel}
            className={cn(styles.item(), className)}
            data-active={isActive ? 'true' : undefined}
            data-slot="sidebar-item"
            href={href}
            title={linkProps?.title ?? collapsedTitle}
            onClick={(event) => {
              linkProps?.onClick?.(event);
              onClick?.();
            }}
          >
            {content}
          </a>
        </li>
      );
    }

    return (
      <li ref={reference}>
        <button
          {...buttonProps}
          aria-current={isActive ? 'page' : undefined}
          aria-label={resolvedAriaLabel}
          className={cn(styles.item(), className)}
          data-active={isActive ? 'true' : undefined}
          data-slot="sidebar-item"
          disabled={isDisabled}
          title={buttonProps?.title ?? collapsedTitle}
          type="button"
          onClick={(event) => {
            buttonProps?.onClick?.(event);
            onClick?.();
          }}
        >
          {content}
        </button>
      </li>
    );
  },
);

SidebarItem.displayName = 'IdeasUI.SidebarItem';

/** Expandable nested navigation submenu group. */
export function SidebarSubmenu({
  label,
  icon,
  defaultOpen = false,
  className,
  children,
}: SidebarSubmenuProps): JSX.Element {
  const { styles } = useSidebar();
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <li data-slot="sidebar-submenu">
      <button
        aria-controls={panelId}
        aria-expanded={isOpen}
        aria-label={typeof label === 'string' ? label : undefined}
        className={cn(styles.item(), className)}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {icon ? <span className="inline-flex shrink-0">{icon}</span> : null}
        <span className={styles.itemLabel()}>{label}</span>
        <svg
          aria-hidden="true"
          className={cn(
            'text-content-muted ms-auto size-4 shrink-0 transition-transform duration-150',
            'group-data-[collapsible=icon]/sidebar:group-data-[state=collapsed]/sidebar:hidden',
            'rtl:rotate-180',
            isOpen ? 'rotate-90 rtl:rotate-90' : 'rotate-0',
          )}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
      {isOpen ? (
        <ul className={styles.submenuList()} id={panelId}>
          {children}
        </ul>
      ) : null}
    </li>
  );
}

SidebarSubmenu.displayName = 'IdeasUI.SidebarSubmenu';

/** Toggle button that collapses/expands the `Sidebar`. */
export const SidebarTrigger = forwardRef<HTMLButtonElement, SidebarTriggerProps>(
  (
    { 'aria-label': ariaLabel = 'Toggle sidebar', className, children, onClick, ...rest },
    reference,
  ): JSX.Element => {
    const { styles, isCollapsed, toggleSidebar } = useSidebar();

    return (
      <button
        {...rest}
        ref={reference}
        aria-expanded={!isCollapsed}
        aria-label={ariaLabel}
        className={cn(styles.trigger(), className)}
        data-slot="sidebar-trigger"
        type="button"
        onClick={(event) => {
          onClick?.(event);
          toggleSidebar();
        }}
      >
        {children ?? (
          <svg
            aria-hidden="true"
            className="size-4"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <rect height="18" rx="2" width="18" x="3" y="3" />
            <path d="M9 3v18" />
          </svg>
        )}
      </button>
    );
  },
);

SidebarTrigger.displayName = 'IdeasUI.SidebarTrigger';

/** Clickable vertical edge rail for toggling `Sidebar` width. */
export const SidebarRail = forwardRef<HTMLButtonElement, SidebarTriggerProps>(
  (
    { 'aria-label': ariaLabel = 'Toggle sidebar', className, onClick, ...rest },
    reference,
  ): JSX.Element => {
    const { styles, toggleSidebar } = useSidebar();

    return (
      <button
        {...rest}
        ref={reference}
        aria-label={ariaLabel}
        className={cn(styles.rail(), className)}
        data-slot="sidebar-rail"
        tabIndex={-1}
        title={ariaLabel}
        type="button"
        onClick={(event) => {
          onClick?.(event);
          toggleSidebar();
        }}
      />
    );
  },
);

SidebarRail.displayName = 'IdeasUI.SidebarRail';

/** Horizontal divider separating groups inside `SidebarContent`. */
export const SidebarSeparator = forwardRef<HTMLHRElement, SidebarSeparatorProps>(
  ({ className }, reference): JSX.Element => {
    const { styles } = useSidebar();

    return (
      <hr
        ref={reference}
        className={cn(styles.separator(), className)}
        data-slot="sidebar-separator"
      />
    );
  },
);

SidebarSeparator.displayName = 'IdeasUI.SidebarSeparator';

/** Main workspace sibling region paired with `Sidebar`. */
export const SidebarInset = forwardRef<HTMLElement, SidebarSectionProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const { styles } = useSidebar();

    return (
      <main
        {...rest}
        ref={reference}
        className={cn(styles.inset(), className)}
        data-slot="sidebar-inset"
      >
        {children}
      </main>
    );
  },
);

SidebarInset.displayName = 'IdeasUI.SidebarInset';
