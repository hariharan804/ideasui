import type { AlertDescriptionProps } from './alert.types';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useAlertContext } from './alert-context';

export const AlertDescription = forwardRef<HTMLDivElement, AlertDescriptionProps>(
  ({ className, ...rest }, ref) => {
    const { styles, classNames, slotProps } = useAlertContext('AlertDescription');

    return (
      <div
        ref={ref}
        data-slot="alert-description"
        {...slotProps?.description}
        {...rest}
        className={cn(
          styles.description(),
          classNames?.description,
          slotProps?.description?.className,
          className,
        )}
      />
    );
  },
);

AlertDescription.displayName = 'IdeasUI.AlertDescription';
