import type { ProgressBarHeaderProps } from './progress-bar.types';

import { forwardRef, memo } from 'react';
import { cn } from '@ideasui/utils';

import { useProgressBarStylesContext } from './progress-bar-context';

export const ProgressBarHeader = memo(
  forwardRef<HTMLDivElement, ProgressBarHeaderProps>(({ className, ...rest }, ref) => {
    const { styles, classNames, slotProps } = useProgressBarStylesContext('ProgressBarHeader');

    return (
      <div
        ref={ref}
        data-slot="progress-bar-header"
        {...slotProps?.header}
        {...rest}
        className={cn(styles.header(), classNames?.header, slotProps?.header?.className, className)}
      />
    );
  }),
);

ProgressBarHeader.displayName = 'IdeasUI.ProgressBarHeader';
