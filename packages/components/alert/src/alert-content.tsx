import type { AlertContentProps } from './alert.types';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useAlertContext } from './alert-context';

export const AlertContent = forwardRef<HTMLDivElement, AlertContentProps>(
  ({ className, ...rest }, ref) => {
    const { styles, classNames, slotProps } = useAlertContext('AlertContent');

    return (
      <div
        ref={ref}
        data-slot="alert-content"
        {...slotProps?.content}
        {...rest}
        className={cn(
          styles.content(),
          classNames?.content,
          slotProps?.content?.className,
          className,
        )}
      />
    );
  },
);

AlertContent.displayName = 'IdeasUI.AlertContent';
