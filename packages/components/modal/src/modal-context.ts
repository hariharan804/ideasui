'use client';

import type { ModalClassNames, ModalSize } from './modal.types';
import type { ModalReturnType } from '@ideasui/theme/recipes';

import { createContext, useContext } from 'react';

export interface ModalContextValue {
  readonly size: ModalSize;
  readonly descriptionId: string;
  readonly close: () => void;
  readonly styles: ModalReturnType;
  readonly classNames?: ModalClassNames;
}

export const ModalContext = createContext<ModalContextValue | null>(null);

export function useModalContext(): ModalContextValue | null {
  return useContext(ModalContext);
}

export function useRequiredModalContext(componentName: string): ModalContextValue {
  const context = useContext(ModalContext);

  if (!context) {
    throw new Error(`<${componentName}> must be rendered inside a <Modal> component.`);
  }

  return context;
}
