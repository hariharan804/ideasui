import type { StepperContentProps } from './stepper.types';

import { forwardRef, memo } from 'react';
import { cn } from '@ideasui/utils';

import { useStepperContext, useStepperItemContext } from './stepper-context';

export const StepperContent = memo(
  forwardRef<HTMLDivElement, StepperContentProps>(
    ({ className, keepMounted = false, ...rest }, ref) => {
      const { styles, classNames } = useStepperContext('StepperContent');
      const { status } = useStepperItemContext('StepperContent');
      const isActive = status === 'active';

      if (!isActive && !keepMounted) {
        return null;
      }

      return (
        <div
          ref={ref}
          className={cn(styles.content(), classNames?.content, className)}
          data-slot="stepper-content"
          hidden={!isActive}
          {...rest}
        />
      );
    },
  ),
);

StepperContent.displayName = 'IdeasUI.StepperContent';
