import type { AlertTitleProps } from './alert.types';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useAlertContext } from './alert-context';

export const AlertTitle = forwardRef<HTMLDivElement, AlertTitleProps>(
  ({ className, ...rest }, ref) => {
    const { styles, classNames, slotProps } = useAlertContext('AlertTitle');

    return (
      <div
        ref={ref}
        data-slot="alert-title"
        {...slotProps?.title}
        {...rest}
        className={cn(styles.title(), classNames?.title, slotProps?.title?.className, className)}
      />
    );
  },
);

AlertTitle.displayName = 'IdeasUI.AlertTitle';
