import type { AlertActionProps } from './alert.types';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useAlertContext } from './alert-context';

export const AlertAction = forwardRef<HTMLDivElement, AlertActionProps>(
  ({ className, ...rest }, ref) => {
    const { styles, classNames, slotProps } = useAlertContext('AlertAction');

    return (
      <div
        ref={ref}
        data-slot="alert-action"
        {...slotProps?.action}
        {...rest}
        className={cn(styles.action(), classNames?.action, slotProps?.action?.className, className)}
      />
    );
  },
);

AlertAction.displayName = 'IdeasUI.AlertAction';
