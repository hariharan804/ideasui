import type { ProgressBarClassNames, ProgressBarSlotProps } from './progress-bar.types';
import type { progressBar } from '@ideasui/theme/recipes';

import { createContext, useContext } from 'react';

export interface ProgressBarStylesContextValue {
  readonly styles: ReturnType<typeof progressBar>;
  readonly classNames?: ProgressBarClassNames;
  readonly slotProps?: ProgressBarSlotProps;
}

export interface ProgressBarStateContextValue {
  readonly percentage?: number;
  readonly valueText?: string;
  readonly isIndeterminate: boolean;
}

export const ProgressBarStylesContext = createContext<ProgressBarStylesContextValue | null>(null);
export const ProgressBarStateContext = createContext<ProgressBarStateContextValue | null>(null);

export function useProgressBarStylesContext(componentName: string): ProgressBarStylesContextValue {
  const context = useContext(ProgressBarStylesContext);

  if (!context) {
    throw new Error(`<${componentName}> must be rendered inside <ProgressBar>.`);
  }

  return context;
}

export function useProgressBarStateContext(componentName: string): ProgressBarStateContextValue {
  const context = useContext(ProgressBarStateContext);

  if (!context) {
    throw new Error(`<${componentName}> must be rendered inside <ProgressBar>.`);
  }

  return context;
}
