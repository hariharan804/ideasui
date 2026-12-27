import type { EmptyStateDescriptionProps } from './empty-state.types';

import { forwardRef, memo } from 'react';
import { cn } from '@ideasui/utils';

import { useEmptyStateContext } from './empty-state-context';

export const EmptyStateDescription = memo(
  forwardRef<HTMLParagraphElement, EmptyStateDescriptionProps>(({ className, ...rest }, ref) => {
    const { styles, classNames, slotProps } = useEmptyStateContext('EmptyStateDescription');

    return (
      <p
        ref={ref}
        data-slot="empty-state-description"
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
  }),
);

EmptyStateDescription.displayName = 'IdeasUI.EmptyStateDescription';
