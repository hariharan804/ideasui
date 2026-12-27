'use client';

import type { TableCaptionSide, TableClassNames, TableSize, TableVariant } from './table.types';
import type { TableReturnType } from '@ideasui/theme/recipes';

import { createContext, useContext } from 'react';

export interface TableContextValue {
  readonly variant: TableVariant;
  readonly size: TableSize;
  readonly captionSide: TableCaptionSide;
  readonly isHoverable: boolean;
  readonly isStickyHeader: boolean;
  readonly isHeaderHidden: boolean;
  readonly styles: TableReturnType;
  readonly classNames?: TableClassNames;
}

export const TableContext = createContext<TableContextValue | null>(null);

export function useTableContext(): TableContextValue | null {
  return useContext(TableContext);
}

export function useRequiredTableContext(componentName: string): TableContextValue {
  const context = useContext(TableContext);

  if (!context) {
    throw new Error(`<${componentName}> must be rendered inside a <Table> component.`);
  }

  return context;
}
