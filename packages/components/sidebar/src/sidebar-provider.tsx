'use client';

import type { SidebarProviderProps } from './sidebar.types';
import type { JSX } from 'react';

import { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { sidebar as sidebarRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { SidebarContext } from './sidebar-context';

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }

  const tagName = target.tagName.toLowerCase();

  return (
    target.isContentEditable ||
    tagName === 'input' ||
    tagName === 'textarea' ||
    tagName === 'select'
  );
}

/** State provider and layout shell for `Sidebar` and `Sidebar.Inset`. */
export const SidebarProvider = forwardRef<HTMLDivElement, SidebarProviderProps>(
  (
    {
      isCollapsed: controlledCollapsed,
      defaultCollapsed = false,
      onCollapsedChange,
      isMobileOpen: controlledMobileOpen,
      onMobileOpenChange,
      enableShortcut = true,
      className,
      children,
      ...rest
    },
    reference,
  ): JSX.Element => {
    const [uncontrolledCollapsed, setUncontrolledCollapsed] = useState(defaultCollapsed);
    const [uncontrolledMobileOpen, setUncontrolledMobileOpen] = useState(false);

    const isCollapsed = controlledCollapsed ?? uncontrolledCollapsed;
    const isMobileOpen = controlledMobileOpen ?? uncontrolledMobileOpen;

    const isCollapsedRef = useRef(isCollapsed);

    useEffect(() => {
      isCollapsedRef.current = isCollapsed;
    }, [isCollapsed]);

    const setCollapsed = useCallback(
      (next: boolean): void => {
        if (controlledCollapsed === undefined) {
          setUncontrolledCollapsed(next);
        }
        onCollapsedChange?.(next);
      },
      [controlledCollapsed, onCollapsedChange],
    );

    const setMobileOpen = useCallback(
      (next: boolean): void => {
        if (controlledMobileOpen === undefined) {
          setUncontrolledMobileOpen(next);
        }
        onMobileOpenChange?.(next);
      },
      [controlledMobileOpen, onMobileOpenChange],
    );

    const toggleSidebar = useCallback((): void => {
      setCollapsed(!isCollapsedRef.current);
    }, [setCollapsed]);

    useEffect(() => {
      if (!enableShortcut) {
        return;
      }

      const handleKeyDown = (event: KeyboardEvent): void => {
        if (isEditableTarget(event.target)) {
          return;
        }

        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'b') {
          event.preventDefault();
          toggleSidebar();
        }
      };

      globalThis.window.addEventListener('keydown', handleKeyDown);

      return () => {
        globalThis.window.removeEventListener('keydown', handleKeyDown);
      };
    }, [enableShortcut, toggleSidebar]);

    const styles = useMemo(() => sidebarRecipe(), []);

    const contextValue = useMemo(
      () => ({
        isCollapsed,
        setCollapsed,
        toggleSidebar,
        isMobileOpen,
        setMobileOpen,
        styles,
      }),
      [isCollapsed, setCollapsed, toggleSidebar, isMobileOpen, setMobileOpen, styles],
    );

    return (
      <SidebarContext.Provider value={contextValue}>
        <div
          {...rest}
          ref={reference}
          className={cn(styles.provider(), className)}
          data-slot="sidebar-provider"
          data-state={isCollapsed ? 'collapsed' : 'expanded'}
        >
          {children}
        </div>
      </SidebarContext.Provider>
    );
  },
);

SidebarProvider.displayName = 'IdeasUI.SidebarProvider';
