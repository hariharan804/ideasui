import type { EmptyStateActionsProps } from './empty-state.types';

import { forwardRef, memo } from 'react';
import { cn } from '@ideasui/utils';

import { useEmptyStateContext } from './empty-state-context';

export const EmptyStateActions = memo(
  forwardRef<HTMLDivElement, EmptyStateActionsProps>(({ className, ...rest }, ref) => {
    const { styles, classNames, slotProps } = useEmptyStateContext('EmptyStateActions');

    return (
      <div
        ref={ref}
        data-slot="empty-state-actions"
        {...slotProps?.actions}
        {...rest}
        className={cn(
          styles.actions(),
          classNames?.actions,
          slotProps?.actions?.className,
          className,
        )}
      />
    );
  }),
);

EmptyStateActions.displayName = 'IdeasUI.EmptyStateActions';
