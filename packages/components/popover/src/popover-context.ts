'use client';

import type { PopoverClassNames, PopoverPlacement, PopoverSize } from './popover.types';
import type { PopoverReturnType } from '@ideasui/theme/recipes';

import { createContext, useContext } from 'react';

export interface PopoverContextValue {
  readonly size: PopoverSize;
  readonly placement: PopoverPlacement;
  readonly shouldFlip: boolean;
  readonly offset: number;
  readonly crossOffset: number;
  readonly isDismissable: boolean;
  readonly isKeyboardDismissDisabled: boolean;
  readonly isNonModal: boolean;
  readonly descriptionId: string;
  readonly styles: PopoverReturnType;
  readonly classNames?: PopoverClassNames;
}

export const PopoverContext = createContext<PopoverContextValue | null>(null);

export function useRequiredPopoverContext(componentName: string): PopoverContextValue {
  const context = useContext(PopoverContext);

  if (!context) {
    throw new Error(`<${componentName}> must be rendered inside <Popover>.`);
  }

  return context;
}
