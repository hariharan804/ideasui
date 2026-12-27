import type { StepStatus, StepperItemProps } from './stepper.types';
import type { StepperItemContextValue } from './stepper-context';

import { forwardRef, memo, useMemo } from 'react';
import { cn } from '@ideasui/utils';

import { StepperItemContext, useStepperContext } from './stepper-context';

function deriveStatus(step: number, activeStep: number): StepStatus {
  if (step < activeStep) {
    return 'completed';
  }
  if (step === activeStep) {
    return 'active';
  }

  return 'upcoming';
}

export const StepperItem = memo(
  forwardRef<HTMLLIElement, StepperItemProps>(
    (
      { className, step, status: statusOverride, isDisabled: itemDisabled = false, ...rest },
      ref,
    ) => {
      const {
        styles,
        activeStep,
        isLinear,
        isDisabled: rootDisabled,
        classNames,
      } = useStepperContext('StepperItem');

      const status = statusOverride ?? deriveStatus(step, activeStep);
      const isDisabled = rootDisabled || itemDisabled || (isLinear && step > activeStep);

      const itemContext = useMemo<StepperItemContextValue>(
        () => ({ step, status, isDisabled }),
        [step, status, isDisabled],
      );

      return (
        <StepperItemContext.Provider value={itemContext}>
          <li
            ref={ref}
            className={cn(styles.item(), classNames?.item, className)}
            data-disabled={isDisabled || undefined}
            data-slot="stepper-item"
            data-status={status}
            {...rest}
          />
        </StepperItemContext.Provider>
      );
    },
  ),
);

StepperItem.displayName = 'IdeasUI.StepperItem';
