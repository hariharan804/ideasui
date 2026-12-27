import type { AlertIconProps } from './alert.types';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useAlertContext } from './alert-context';
import { StatusIcon } from './alert-icons';

export const AlertIcon = forwardRef<HTMLSpanElement, AlertIconProps>(
  ({ className, children, ...rest }, ref) => {
    const { styles, status, classNames, slotProps } = useAlertContext('AlertIcon');

    return (
      <span
        ref={ref}
        aria-hidden="true"
        data-slot="alert-icon"
        {...slotProps?.icon}
        {...rest}
        className={cn(styles.icon(), classNames?.icon, slotProps?.icon?.className, className)}
      >
        {children ?? <StatusIcon status={status} />}
      </span>
    );
  },
);

AlertIcon.displayName = 'IdeasUI.AlertIcon';
