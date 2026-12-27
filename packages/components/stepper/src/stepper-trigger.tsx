import type { StepperTriggerProps } from './stepper.types';
import type { KeyboardEvent, MouseEvent } from 'react';

import { forwardRef, memo, useCallback } from 'react';
import { cn } from '@ideasui/utils';

import { useStepperContext, useStepperItemContext } from './stepper-context';

export const StepperTrigger = memo(
  forwardRef<HTMLButtonElement, StepperTriggerProps>(
    ({ className, onClick, onKeyDown, disabled, ...rest }, ref) => {
      const { styles, isClickable, classNames, selectStep, onTriggerKeyDown } =
        useStepperContext('StepperTrigger');
      const { step, status, isDisabled } = useStepperItemContext('StepperTrigger');

      const resolvedDisabled = disabled ?? (isDisabled || !isClickable);

      const handleClick = useCallback(
        (event: MouseEvent<HTMLButtonElement>) => {
          onClick?.(event);
          if (!event.defaultPrevented && !resolvedDisabled) {
            selectStep(step);
          }
        },
        [onClick, resolvedDisabled, selectStep, step],
      );

      const handleKeyDown = useCallback(
        (event: KeyboardEvent<HTMLButtonElement>) => {
          onKeyDown?.(event);
          if (!event.defaultPrevented) {
            onTriggerKeyDown(event);
          }
        },
        [onKeyDown, onTriggerKeyDown],
      );

      return (
        <button
          ref={ref}
          {...rest}
          aria-current={status === 'active' ? 'step' : undefined}
          className={cn(
            styles.trigger(),
            isClickable && !resolvedDisabled ? 'cursor-pointer' : 'cursor-default',
            classNames?.trigger,
            className,
          )}
          data-slot="stepper-trigger"
          data-status={status}
          disabled={resolvedDisabled}
          type="button"
          onClick={handleClick}
          onKeyDown={handleKeyDown}
        />
      );
    },
  ),
);

StepperTrigger.displayName = 'IdeasUI.StepperTrigger';
