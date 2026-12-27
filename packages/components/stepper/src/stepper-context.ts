import type {
  StepStatus,
  StepperClassNames,
  StepperOrientation,
  StepperVariant,
} from './stepper.types';
import type { stepper } from '@ideasui/theme/recipes';
import type { KeyboardEvent } from 'react';

import { createContext, useContext } from 'react';

export interface StepperContextValue {
  readonly styles: ReturnType<typeof stepper>;
  readonly activeStep: number;
  readonly orientation: StepperOrientation;
  readonly variant: StepperVariant;
  readonly isClickable: boolean;
  readonly isLinear: boolean;
  readonly isDisabled: boolean;
  readonly classNames?: StepperClassNames;
  readonly selectStep: (stepIndex: number) => void;
  readonly onTriggerKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
}

export interface StepperItemContextValue {
  readonly step: number;
  readonly status: StepStatus;
  readonly isDisabled: boolean;
}

export const StepperContext = createContext<StepperContextValue | null>(null);
export const StepperItemContext = createContext<StepperItemContextValue | null>(null);

export function useStepperContext(componentName: string): StepperContextValue {
  const context = useContext(StepperContext);

  if (!context) {
    throw new Error(`<${componentName}> must be rendered inside <Stepper>.`);
  }

  return context;
}

export function useStepperItemContext(componentName: string): StepperItemContextValue {
  const context = useContext(StepperItemContext);

  if (!context) {
    throw new Error(`<${componentName}> must be rendered inside <Stepper.Item>.`);
  }

  return context;
}
