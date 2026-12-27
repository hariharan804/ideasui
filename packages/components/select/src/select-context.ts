'use client';

import type { OverlayPlacement } from '@ideasui/overlay';
import type {
  SelectClassNames,
  SelectLabelVariant,
  SelectSelectionMode,
  SelectSize,
  SelectVariant,
} from './select.types';
import type { SelectReturnType } from '@ideasui/theme/recipes';
import type { ReactNode } from 'react';
import type { Key } from 'react-aria-components';

import { createContext, useContext } from 'react';

export interface SelectContextValue {
  readonly triggerId: string;
  readonly labelId: string;
  readonly descriptionId: string;
  readonly errorId: string;
  readonly variant: SelectVariant;
  readonly labelVariant: SelectLabelVariant;
  readonly size: SelectSize;
  readonly selectionMode: SelectSelectionMode;
  readonly placeholder: string;
  readonly isOpen: boolean;
  readonly setIsOpen: (open: boolean) => void;
  readonly selectedKeys: Set<Key>;
  readonly onSelectionChange: (keys: Set<Key>) => void;
  readonly removeKey: (key: Key) => void;
  readonly disabledKeys?: Iterable<Key>;
  readonly labelMap: Map<Key, ReactNode>;
  readonly registerLabel: (key: Key, label: ReactNode) => void;
  readonly maxVisibleChips?: number;
  readonly placement: OverlayPlacement;
  readonly shouldFlip: boolean;
  readonly isKeyboardDismissDisabled: boolean;
  readonly isDisabled: boolean;
  readonly isReadOnly: boolean;
  readonly isRequired: boolean;
  readonly isInvalid: boolean;
  readonly styles: SelectReturnType;
  readonly classNames?: SelectClassNames;
}

export const SelectContext = createContext<SelectContextValue | null>(null);

export function useSelectContext(): SelectContextValue | null {
  return useContext(SelectContext);
}

export function useRequiredSelectContext(componentName: string): SelectContextValue {
  const context = useContext(SelectContext);

  if (!context) {
    throw new Error(`<${componentName}> must be rendered inside a <Select> component.`);
  }

  return context;
}
