'use client';

import type { SidebarReturnType } from '@ideasui/theme/recipes';

import { createContext, useContext } from 'react';

export interface SidebarContextValue {
  readonly isCollapsed: boolean;
  readonly setCollapsed: (collapsed: boolean) => void;
  readonly toggleSidebar: () => void;
  readonly isMobileOpen: boolean;
  readonly setMobileOpen: (open: boolean) => void;
  readonly styles: SidebarReturnType;
}

export const SidebarContext = createContext<SidebarContextValue | null>(null);

/** Reads the enclosing `SidebarProvider` state and actions. */
export function useSidebar(): SidebarContextValue {
  const context = useContext(SidebarContext);

  if (!context) {
    throw new Error('Sidebar components must be rendered inside <Sidebar.Provider>.');
  }

  return context;
}
