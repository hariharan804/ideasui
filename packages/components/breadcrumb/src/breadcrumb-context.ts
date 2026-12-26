'use client';

import type { BreadcrumbClassNames, BreadcrumbSize, BreadcrumbVariant } from './breadcrumb.types';
import type { BreadcrumbReturnType } from '@ideasui/theme/recipes';
import type { ReactNode } from 'react';

import { createContext, useContext } from 'react';

export interface BreadcrumbContextValue {
  readonly variant: BreadcrumbVariant;
  readonly size: BreadcrumbSize;
  readonly separator: ReactNode;
  readonly isDisabled: boolean;
  readonly styles: BreadcrumbReturnType;
  readonly classNames?: BreadcrumbClassNames;
}

export const BreadcrumbContext = createContext<BreadcrumbContextValue | null>(null);

export function useBreadcrumbContext(): BreadcrumbContextValue | null {
  return useContext(BreadcrumbContext);
}

export function useRequiredBreadcrumbContext(componentName: string): BreadcrumbContextValue {
  const context = useContext(BreadcrumbContext);

  if (!context) {
    throw new Error(`<${componentName}> must be rendered inside a <Breadcrumb> component.`);
  }

  return context;
}
