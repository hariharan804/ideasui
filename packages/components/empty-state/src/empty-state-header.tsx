import type { EmptyStateHeaderProps } from './empty-state.types';

import { forwardRef, memo } from 'react';
import { cn } from '@ideasui/utils';

import { useEmptyStateContext } from './empty-state-context';

export const EmptyStateHeader = memo(
  forwardRef<HTMLDivElement, EmptyStateHeaderProps>(({ className, ...rest }, ref) => {
    const { styles, classNames, slotProps } = useEmptyStateContext('EmptyStateHeader');

    return (
      <div
        ref={ref}
        data-slot="empty-state-header"
        {...slotProps?.header}
        {...rest}
        className={cn(styles.header(), classNames?.header, slotProps?.header?.className, className)}
      />
    );
  }),
);

EmptyStateHeader.displayName = 'IdeasUI.EmptyStateHeader';
