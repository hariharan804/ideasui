'use client';

import type {
  PaginationClassNames,
  PaginationColor,
  PaginationLayout,
  PaginationRadius,
  PaginationSize,
  PaginationSummaryInfo,
  PaginationVariant,
} from './pagination.types';
import type { PaginationReturnType } from '@ideasui/theme/recipes';
import type { ReactNode } from 'react';

import { createContext, useContext } from 'react';

export interface PaginationContextValue {
  readonly total: number;
  readonly totalRecords?: number;
  readonly page: number;
  readonly pageSize: number;
  readonly pageSizeOptions: readonly number[];
  readonly startRecord: number;
  readonly endRecord: number;
  readonly goToPage: (page: number) => void;
  readonly setPageSize: (size: number) => void;
  readonly loop: boolean;
  readonly isDisabled: boolean;
  readonly showLabels: boolean;
  readonly formatSummary?: (info: PaginationSummaryInfo) => ReactNode;
  readonly variant: PaginationVariant;
  readonly layout: PaginationLayout;
  readonly color: PaginationColor;
  readonly size: PaginationSize;
  readonly radius: PaginationRadius;
  readonly isCompact: boolean;
  readonly getHref?: (page: number) => string;
  readonly styles: PaginationReturnType;
  readonly classNames?: PaginationClassNames;
}

export const PaginationContext = createContext<PaginationContextValue | null>(null);

export function useRequiredPaginationContext(componentName: string): PaginationContextValue {
  const context = useContext(PaginationContext);

  if (!context) {
    throw new Error(`<${componentName}> must be rendered inside <Pagination>.`);
  }

  return context;
}
