'use client';

import type { AccordionClassNames, AccordionSize, AccordionVariant } from './accordion.types';
import type { AccordionReturnType } from '@ideasui/theme/recipes';

import { createContext, useContext } from 'react';

export interface AccordionContextValue {
  readonly variant: AccordionVariant;
  readonly size: AccordionSize;
  readonly hideDividers: boolean;
  readonly styles: AccordionReturnType;
  readonly classNames?: AccordionClassNames;
}

export const AccordionContext = createContext<AccordionContextValue | null>(null);

export function useAccordionContext(): AccordionContextValue | null {
  return useContext(AccordionContext);
}

export function useRequiredAccordionContext(componentName: string): AccordionContextValue {
  const context = useContext(AccordionContext);

  if (!context) {
    throw new Error(`<${componentName}> must be rendered inside an <Accordion> component.`);
  }

  return context;
}
