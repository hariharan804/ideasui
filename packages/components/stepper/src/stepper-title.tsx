import type { StepperTitleProps } from './stepper.types';

import { forwardRef, memo } from 'react';
import { cn } from '@ideasui/utils';

import { useStepperContext, useStepperItemContext } from './stepper-context';

export const StepperTitle = memo(
  forwardRef<HTMLSpanElement, StepperTitleProps>(({ className, ...rest }, ref) => {
    const { styles, classNames } = useStepperContext('StepperTitle');
    const { status } = useStepperItemContext('StepperTitle');

    return (
      <span
        ref={ref}
        className={cn(styles.title(), classNames?.title, className)}
        data-slot="stepper-title"
        data-status={status}
        {...rest}
      />
    );
  }),
);

StepperTitle.displayName = 'IdeasUI.StepperTitle';
