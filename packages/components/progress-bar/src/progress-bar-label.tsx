import type { ProgressBarLabelProps } from './progress-bar.types';

import { forwardRef, memo } from 'react';
import { Label } from 'react-aria-components';
import { cn } from '@ideasui/utils';

import { useProgressBarStylesContext } from './progress-bar-context';

export const ProgressBarLabel = memo(
  forwardRef<HTMLLabelElement, ProgressBarLabelProps>(({ className, ...rest }, ref) => {
    const { styles, classNames, slotProps } = useProgressBarStylesContext('ProgressBarLabel');

    return (
      <Label
        ref={ref}
        data-slot="progress-bar-label"
        {...slotProps?.label}
        {...rest}
        className={cn(styles.label(), classNames?.label, slotProps?.label?.className, className)}
      />
    );
  }),
);

ProgressBarLabel.displayName = 'IdeasUI.ProgressBarLabel';
