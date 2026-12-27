import type { ProgressBarValueProps } from './progress-bar.types';

import { forwardRef, memo } from 'react';
import { cn } from '@ideasui/utils';

import { useProgressBarStateContext, useProgressBarStylesContext } from './progress-bar-context';

export const ProgressBarValue = memo(
  forwardRef<HTMLSpanElement, ProgressBarValueProps>(({ className, children, ...rest }, ref) => {
    const { styles, classNames, slotProps } = useProgressBarStylesContext('ProgressBarValue');
    const { valueText, isIndeterminate } = useProgressBarStateContext('ProgressBarValue');

    const content = children ?? (isIndeterminate ? undefined : valueText);

    if (content === undefined || content === null || content === '') {
      return null;
    }

    return (
      <span
        ref={ref}
        data-slot="progress-bar-value"
        {...slotProps?.value}
        {...rest}
        className={cn(styles.value(), classNames?.value, slotProps?.value?.className, className)}
      >
        {content}
      </span>
    );
  }),
);

ProgressBarValue.displayName = 'IdeasUI.ProgressBarValue';
