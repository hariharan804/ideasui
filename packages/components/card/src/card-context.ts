'use client';

import type { CardColor, CardSize, CardVariant } from './card.types';

import { createContext, useContext } from 'react';

export interface CardContextValue {
  readonly variant: CardVariant;
  readonly color: CardColor;
  readonly size: CardSize;
  readonly isDisabled: boolean;
  readonly isPressable: boolean;
  readonly isHoverable: boolean;
}

export const CardContext = createContext<CardContextValue | null>(null);

/** Nullable hook — used by slots that can degrade gracefully outside `Card` (e.g. `CardMedia`). */
export function useCardContext(): CardContextValue | null {
  return useContext(CardContext);
}

/** Throwing hook — ensures required Card sub-components are rendered inside a `Card`. */
export function useRequiredCardContext(componentName = 'Card sub-component'): CardContextValue {
  const context = useContext(CardContext);

  if (!context) {
    throw new Error(`[IdeasUI] ${componentName} must be used inside a Card.`);
  }

  return context;
}
