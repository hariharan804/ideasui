import type { StepperDescriptionProps } from './stepper.types';

import { forwardRef, memo } from 'react';
import { cn } from '@ideasui/utils';

import { useStepperContext } from './stepper-context';

export const StepperDescription = memo(
  forwardRef<HTMLSpanElement, StepperDescriptionProps>(({ className, ...rest }, ref) => {
    const { styles, classNames } = useStepperContext('StepperDescription');

    return (
      <span
        ref={ref}
        className={cn(styles.description(), classNames?.description, className)}
        data-slot="stepper-description"
        {...rest}
      />
    );
  }),
);

StepperDescription.displayName = 'IdeasUI.StepperDescription';
