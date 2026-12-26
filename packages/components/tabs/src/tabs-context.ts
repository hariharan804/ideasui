'use client';

import type {
  TabsClassNames,
  TabsColor,
  TabsOrientation,
  TabsSize,
  TabsVariant,
} from './tabs.types';
import type { TabsReturnType } from '@ideasui/theme/recipes';

import { createContext, useContext } from 'react';

export interface TabsContextValue {
  readonly variant: TabsVariant;
  readonly color: TabsColor;
  readonly size: TabsSize;
  readonly orientation: TabsOrientation;
  readonly fullWidth: boolean;
  readonly styles: TabsReturnType;
  readonly classNames?: TabsClassNames;
}

export const TabsContext = createContext<TabsContextValue | null>(null);

export function useRequiredTabsContext(componentName = 'Tabs sub-component'): TabsContextValue {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error(`[IdeasUI] ${componentName} must be used inside a Tabs component.`);
  }

  return context;
}
