'use client';

import type {
  TooltipClassNames,
  TooltipColor,
  TooltipPlacement,
  TooltipSize,
  TooltipTriggerMode,
} from './tooltip.types';
import type { TooltipReturnType } from '@ideasui/theme/recipes';
import type { RefObject } from 'react';

import { createContext, useContext } from 'react';

export interface TooltipContextValue {
  readonly isOpen: boolean;
  readonly isDisabled: boolean;
  readonly triggerMode: TooltipTriggerMode;
  readonly tooltipId: string;
  readonly openWithDelay: () => void;
  readonly openImmediate: () => void;
  readonly closeWithDelay: () => void;
  readonly closeImmediate: () => void;
  readonly cancelClose: () => void;
  readonly size: TooltipSize;
  readonly color: TooltipColor;
  readonly placement: TooltipPlacement;
  readonly shouldFlip: boolean;
  readonly offset: number;
  readonly crossOffset: number;
  readonly styles: TooltipReturnType;
  readonly classNames?: TooltipClassNames;
}

export const TooltipContext = createContext<TooltipContextValue | null>(null);
export const TooltipTriggerRefContext = createContext<RefObject<HTMLSpanElement | null> | null>(
  null,
);

export function useRequiredTooltipContext(componentName: string): TooltipContextValue {
  const context = useContext(TooltipContext);

  if (!context) {
    throw new Error(`<${componentName}> must be rendered inside <Tooltip>.`);
  }

  return context;
}
