import type {
  EmptyStateClassNames,
  EmptyStateMediaVariant,
  EmptyStateSize,
  EmptyStateSlotProps,
} from './empty-state.types';
import type { emptyState } from '@ideasui/theme/recipes';

import { createContext, useContext } from 'react';

export interface EmptyStateContextValue {
  readonly styles: ReturnType<typeof emptyState>;
  readonly classNames?: EmptyStateClassNames;
  readonly slotProps?: EmptyStateSlotProps;
  readonly size: EmptyStateSize;
  readonly mediaVariant: EmptyStateMediaVariant;
}

export const EmptyStateContext = createContext<EmptyStateContextValue | null>(null);

export function useEmptyStateContext(componentName: string): EmptyStateContextValue {
  const context = useContext(EmptyStateContext);

  if (!context) {
    throw new Error(`<${componentName}> must be rendered inside <EmptyState>.`);
  }

  return context;
}
