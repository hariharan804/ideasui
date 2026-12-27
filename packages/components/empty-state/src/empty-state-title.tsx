import type { EmptyStateTitleProps } from './empty-state.types';

import { forwardRef, memo } from 'react';
import { cn } from '@ideasui/utils';

import { useEmptyStateContext } from './empty-state-context';

export const EmptyStateTitle = memo(
  forwardRef<HTMLHeadingElement, EmptyStateTitleProps>(
    ({ className, as: Component = 'h3', ...rest }, ref) => {
      const { styles, classNames, slotProps } = useEmptyStateContext('EmptyStateTitle');

      return (
        <Component
          ref={ref}
          data-slot="empty-state-title"
          {...slotProps?.title}
          {...rest}
          className={cn(styles.title(), classNames?.title, slotProps?.title?.className, className)}
        />
      );
    },
  ),
);

EmptyStateTitle.displayName = 'IdeasUI.EmptyStateTitle';
