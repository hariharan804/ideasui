import type { StepperOrientation, StepperProps, StepperStepConfig } from './stepper.types';
import type { StepperContextValue } from './stepper-context';
import type { KeyboardEvent, ReactElement } from 'react';

import { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { stepper } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { StepperContent } from './stepper-content';
import { StepperContext } from './stepper-context';
import { StepperDescription } from './stepper-description';
import { StepperIndicator } from './stepper-indicator';
import { StepperItem } from './stepper-item';
import { StepperSeparator } from './stepper-separator';
import { StepperTitle } from './stepper-title';
import { StepperTrigger } from './stepper-trigger';

function getDirectionKeys(
  orientation: StepperOrientation,
  isRtl: boolean,
): { readonly nextKey: string; readonly prevKey: string } {
  if (orientation === 'vertical') {
    return { nextKey: 'ArrowDown', prevKey: 'ArrowUp' };
  }

  return isRtl
    ? { nextKey: 'ArrowLeft', prevKey: 'ArrowRight' }
    : { nextKey: 'ArrowRight', prevKey: 'ArrowLeft' };
}

function getNextFocusIndex(
  key: string,
  currentIndex: number,
  length: number,
  orientation: StepperOrientation,
  isRtl: boolean,
): number {
  const { nextKey, prevKey } = getDirectionKeys(orientation, isRtl);

  if (key === nextKey) {
    return (currentIndex + 1) % length;
  }
  if (key === prevKey) {
    return (currentIndex - 1 + length) % length;
  }
  if (key === 'Home') {
    return 0;
  }
  if (key === 'End') {
    return length - 1;
  }

  return -1;
}

interface ShorthandListProps {
  readonly steps: readonly StepperStepConfig[];
  readonly styles: ReturnType<typeof stepper>;
  readonly orientation: StepperOrientation;
  readonly slotProps?: NonNullable<StepperProps['slotProps']>;
}

function StepperShorthandItems({
  steps,
  styles,
  orientation,
  slotProps,
}: Readonly<ShorthandListProps>): ReactElement {
  return (
    <>
      {steps.map((stepConfig, index) => {
        const isLast = index === steps.length - 1;
        const description =
          stepConfig.description ?? (stepConfig.isOptional ? 'Optional' : undefined);

        return (
          <StepperItem
            key={stepConfig.id ?? index}
            {...slotProps?.item}
            isDisabled={stepConfig.isDisabled}
            status={stepConfig.status}
            step={index}
          >
            <StepperTrigger {...slotProps?.trigger}>
              <StepperIndicator {...slotProps?.indicator}>{stepConfig.icon}</StepperIndicator>
              <span className={styles.textGroup()}>
                <StepperTitle {...slotProps?.title}>{stepConfig.title}</StepperTitle>
                {description !== undefined && (
                  <StepperDescription {...slotProps?.description}>{description}</StepperDescription>
                )}
              </span>
            </StepperTrigger>
            {orientation === 'vertical' && stepConfig.content !== undefined && (
              <StepperContent>{stepConfig.content}</StepperContent>
            )}
            {!isLast && <StepperSeparator {...slotProps?.separator} />}
          </StepperItem>
        );
      })}
    </>
  );
}

function renderStepperPanel(options: {
  readonly content: StepperStepConfig['content'];
  readonly styles: ReturnType<typeof stepper>;
  readonly classNames?: NonNullable<StepperProps['classNames']>;
  readonly slotProps?: NonNullable<StepperProps['slotProps']>;
}): ReactElement | null {
  const { content, styles, classNames, slotProps } = options;

  if (content === undefined) {
    return null;
  }

  return (
    <div
      data-slot="stepper-content"
      {...slotProps?.content}
      className={cn(styles.content(), classNames?.content, slotProps?.content?.className)}
    >
      {content}
    </div>
  );
}

const StepperRoot = forwardRef<HTMLElement, StepperProps>((props, ref) => {
  const {
    activeStep: controlledStep,
    defaultActiveStep = 0,
    onStepChange,
    orientation = 'horizontal',
    variant = 'default',
    size = 'md',
    color = 'primary',
    isClickable = true,
    isLinear = false,
    isDisabled = false,
    steps,
    'aria-label': ariaLabel = 'Progress steps',
    className,
    classNames,
    slotProps,
    children,
    ...rest
  } = props;

  const isControlled = controlledStep !== undefined;
  const [internalStep, setInternalStep] = useState(defaultActiveStep);
  const activeStep = isControlled ? controlledStep : internalStep;

  const onStepChangeRef = useRef(onStepChange);

  useEffect(() => {
    onStepChangeRef.current = onStepChange;
  }, [onStepChange]);

  const selectStep = useCallback(
    (stepIndex: number) => {
      if (!isControlled) {
        setInternalStep(stepIndex);
      }
      onStepChangeRef.current?.(stepIndex);
    },
    [isControlled],
  );

  const onTriggerKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>) => {
      if (!isClickable || isDisabled) {
        return;
      }

      const listEl = event.currentTarget.closest('[data-slot="stepper-list"]');

      if (!listEl) {
        return;
      }

      // eslint-disable-next-line unicorn/prefer-spread
      const buttons = Array.from(
        listEl.querySelectorAll<HTMLButtonElement>('[data-slot="stepper-trigger"]:not(:disabled)'),
      );
      const currentIndex = buttons.indexOf(event.currentTarget);

      if (currentIndex === -1 || buttons.length === 0) {
        return;
      }

      const isRtl =
        listEl.closest('[dir]')?.getAttribute('dir') === 'rtl' ||
        globalThis.document?.dir === 'rtl';
      const targetIndex = getNextFocusIndex(
        event.key,
        currentIndex,
        buttons.length,
        orientation,
        isRtl,
      );

      if (targetIndex !== -1) {
        event.preventDefault();
        buttons[targetIndex]?.focus();
      }
    },
    [isClickable, isDisabled, orientation],
  );

  const styles = useMemo(
    () => stepper({ orientation, variant, size, color }),
    [orientation, variant, size, color],
  );

  const contextValue = useMemo<StepperContextValue>(
    () => ({
      styles,
      activeStep,
      orientation,
      variant,
      isClickable,
      isLinear,
      isDisabled,
      classNames,
      selectStep,
      onTriggerKeyDown,
    }),
    [
      styles,
      activeStep,
      orientation,
      variant,
      isClickable,
      isLinear,
      isDisabled,
      classNames,
      selectStep,
      onTriggerKeyDown,
    ],
  );

  const activeHorizontalContent =
    orientation === 'horizontal' ? steps?.[activeStep]?.content : undefined;

  return (
    <StepperContext.Provider value={contextValue}>
      <nav
        ref={ref}
        aria-label={ariaLabel}
        className={cn(styles.base(), classNames?.base, className)}
        data-orientation={orientation}
        data-slot="stepper"
        data-variant={variant}
        {...rest}
      >
        <ol
          data-slot="stepper-list"
          {...slotProps?.list}
          className={cn(styles.list(), classNames?.list, slotProps?.list?.className)}
        >
          {children ??
            (steps ? (
              <StepperShorthandItems
                orientation={orientation}
                slotProps={slotProps}
                steps={steps}
                styles={styles}
              />
            ) : null)}
        </ol>
        {renderStepperPanel({
          content: activeHorizontalContent,
          styles,
          classNames,
          slotProps,
        })}
      </nav>
    </StepperContext.Provider>
  );
});

StepperRoot.displayName = 'IdeasUI.Stepper';

export type StepperComponent = typeof StepperRoot & {
  Item: typeof StepperItem;
  Trigger: typeof StepperTrigger;
  Indicator: typeof StepperIndicator;
  Title: typeof StepperTitle;
  Description: typeof StepperDescription;
  Separator: typeof StepperSeparator;
  Content: typeof StepperContent;
};

export const Stepper = Object.assign(StepperRoot, {
  Item: StepperItem,
  Trigger: StepperTrigger,
  Indicator: StepperIndicator,
  Title: StepperTitle,
  Description: StepperDescription,
  Separator: StepperSeparator,
  Content: StepperContent,
}) as StepperComponent;
