import type {
  DrawerClassNames,
  DrawerPlacement,
  DrawerSlotProps,
  DrawerVariant,
} from './drawer.types';
import type { drawer } from '@ideasui/theme/recipes';

import { createContext, useContext } from 'react';

export interface DrawerContextValue {
  readonly styles: ReturnType<typeof drawer>;
  readonly placement: DrawerPlacement;
  readonly variant: DrawerVariant;
  readonly isDismissable: boolean;
  readonly isKeyboardDismissDisabled: boolean;
  readonly showCloseButton: boolean;
  readonly classNames?: DrawerClassNames;
  readonly slotProps?: DrawerSlotProps;
  readonly hasTrigger: boolean;
  readonly isOpen?: boolean;
  readonly defaultOpen?: boolean;
  readonly onOpenChange?: (isOpen: boolean) => void;
}

export const DrawerContext = createContext<DrawerContextValue | null>(null);

export function useDrawerContext(componentName: string): DrawerContextValue {
  const context = useContext(DrawerContext);

  if (!context) {
    throw new Error(`<${componentName}> must be rendered inside <Drawer>.`);
  }

  return context;
}
