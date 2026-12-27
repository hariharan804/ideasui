'use client';

import type {
  DropdownMenuClassNames,
  DropdownMenuPlacement,
  DropdownMenuSelectionMode,
  DropdownMenuSize,
} from './dropdown-menu.types';
import type { DropdownMenuReturnType } from '@ideasui/theme/recipes';
import type { Key, Selection } from 'react-aria-components';

import { createContext, useContext } from 'react';

export interface DropdownMenuContextValue {
  readonly size: DropdownMenuSize;
  readonly placement: DropdownMenuPlacement;
  readonly shouldFlip: boolean;
  readonly offset: number;
  readonly isNonModal: boolean;
  readonly isKeyboardDismissDisabled: boolean;
  readonly selectionMode: DropdownMenuSelectionMode;
  readonly selectedKeys?: 'all' | Iterable<Key>;
  readonly defaultSelectedKeys?: 'all' | Iterable<Key>;
  readonly onSelectionChange?: (keys: Selection) => void;
  readonly onAction?: (key: Key) => void;
  readonly closeOnSelect?: boolean;
  readonly styles: DropdownMenuReturnType;
  readonly classNames?: DropdownMenuClassNames;
}

export const DropdownMenuContext = createContext<DropdownMenuContextValue | null>(null);

export function useRequiredDropdownMenuContext(componentName: string): DropdownMenuContextValue {
  const context = useContext(DropdownMenuContext);

  if (!context) {
    throw new Error(`<${componentName}> must be rendered inside <DropdownMenu>.`);
  }

  return context;
}
