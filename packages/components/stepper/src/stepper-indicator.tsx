import type { StepperIndicatorProps } from './stepper.types';

import { forwardRef, memo } from 'react';
import { cn } from '@ideasui/utils';

import { useStepperContext, useStepperItemContext } from './stepper-context';
import { CHECK_ICON, ERROR_ICON, SPINNER_ICON } from './stepper-icons';

export const StepperIndicator = memo(
  forwardRef<HTMLSpanElement, StepperIndicatorProps>(({ className, children, ...rest }, ref) => {
    const { styles, variant, classNames } = useStepperContext('StepperIndicator');
    const { step, status } = useStepperItemContext('StepperIndicator');

    const isGeometric = variant === 'bar' || variant === 'dots';
    let indicatorContent = isGeometric ? null : (children ?? step + 1);

    if (!isGeometric) {
      if (status === 'completed' && !children) {
        indicatorContent = CHECK_ICON;
      } else if (status === 'error' && !children) {
        indicatorContent = ERROR_ICON;
      } else if (status === 'loading') {
        indicatorContent = SPINNER_ICON;
      }
    }

    return (
      <span
        ref={ref}
        aria-hidden="true"
        className={cn(styles.indicator(), classNames?.indicator, className)}
        data-slot="stepper-indicator"
        data-status={status}
        {...rest}
      >
        {indicatorContent}
      </span>
    );
  }),
);

StepperIndicator.displayName = 'IdeasUI.StepperIndicator';
