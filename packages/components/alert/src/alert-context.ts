import type { alert } from '@ideasui/theme/recipes';
import type { AlertClassNames, AlertSlotProps, AlertStatus } from './alert.types';

import { createContext, useContext } from 'react';

export interface AlertContextValue {
  readonly styles: ReturnType<typeof alert>;
  readonly status: AlertStatus;
  readonly classNames?: AlertClassNames;
  readonly slotProps?: AlertSlotProps;
  readonly closeLabel: string;
  readonly onDismiss: () => void;
}

export const AlertContext = createContext<AlertContextValue | null>(null);

export function useAlertContext(componentName: string): AlertContextValue {
  const context = useContext(AlertContext);

  if (!context) {
    throw new Error(`<${componentName}> must be rendered inside <Alert>.`);
  }

  return context;
}
