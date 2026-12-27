import type { StepperSeparatorProps } from './stepper.types';

import { forwardRef, memo } from 'react';
import { cn } from '@ideasui/utils';

import { useStepperContext, useStepperItemContext } from './stepper-context';

export const StepperSeparator = memo(
  forwardRef<HTMLDivElement, StepperSeparatorProps>(({ className, ...rest }, ref) => {
    const { styles, classNames } = useStepperContext('StepperSeparator');
    const { status } = useStepperItemContext('StepperSeparator');

    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cn(styles.separator(), classNames?.separator, className)}
        data-completed={status === 'completed' || undefined}
        data-slot="stepper-separator"
        {...rest}
      />
    );
  }),
);

StepperSeparator.displayName = 'IdeasUI.StepperSeparator';
