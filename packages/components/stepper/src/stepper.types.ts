import type { ButtonHTMLAttributes, HTMLAttributes, LiHTMLAttributes, ReactNode } from 'react';

/** Layout axis for step items and connectors. */
export type StepperOrientation = 'horizontal' | 'vertical';

/** Visual style treatment for step indicators and connectors. */
export type StepperVariant = 'default' | 'outline' | 'solid' | 'bar' | 'dots';

/** Indicator and typography size preset. */
export type StepperSize = 'sm' | 'md' | 'lg';

/** Semantic accent color for active and completed steps. */
export type StepperColor = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';

/** Computed or overridden state of an individual step. */
export type StepStatus = 'completed' | 'active' | 'upcoming' | 'error' | 'loading';

/** Slot class name overrides for Stepper sub-elements. */
export interface StepperClassNames {
  readonly base?: string;
  readonly list?: string;
  readonly item?: string;
  readonly trigger?: string;
  readonly indicator?: string;
  readonly title?: string;
  readonly description?: string;
  readonly separator?: string;
  readonly content?: string;
}

/** Additional props forwarded to internal Stepper shorthand slots. */
export interface StepperSlotProps {
  readonly list?: HTMLAttributes<HTMLOListElement>;
  readonly item?: Partial<StepperItemProps>;
  readonly trigger?: StepperTriggerProps;
  readonly indicator?: StepperIndicatorProps;
  readonly title?: StepperTitleProps;
  readonly description?: StepperDescriptionProps;
  readonly separator?: StepperSeparatorProps;
  readonly content?: HTMLAttributes<HTMLDivElement>;
}

/** Declarative step configuration used by shorthand `steps` prop. */
export interface StepperStepConfig {
  /** Unique identifier for the step. */
  readonly id?: string | number;
  /** Visible step heading. */
  readonly title: ReactNode;
  /** Optional subtitle below the title. */
  readonly description?: ReactNode;
  /** Optional custom icon replacing the step number. */
  readonly icon?: ReactNode;
  /** Optional step panel content. */
  readonly content?: ReactNode;
  /** Optional status override (`error`, `loading`, `completed`). */
  readonly status?: StepStatus;
  /** Marks the step as optional (renders helper label if no description). */
  readonly isOptional?: boolean;
  /** Disables interaction on this step. @default false */
  readonly isDisabled?: boolean;
}

/** Props for the root `Stepper` component. */
export interface StepperProps extends HTMLAttributes<HTMLElement> {
  /** Controlled 0-based active step index. */
  readonly activeStep?: number;
  /** Initial uncontrolled 0-based active step index. @default 0 */
  readonly defaultActiveStep?: number;
  /** Fired when user selects a navigable step. */
  readonly onStepChange?: (stepIndex: number) => void;
  /** Layout orientation. @default 'horizontal' */
  readonly orientation?: StepperOrientation;
  /** Visual variant preset. @default 'default' */
  readonly variant?: StepperVariant;
  /** Density size preset. @default 'md' */
  readonly size?: StepperSize;
  /** Semantic color for active/completed states. @default 'primary' */
  readonly color?: StepperColor;
  /** Allows clicking steps to jump directly. @default true */
  readonly isClickable?: boolean;
  /** Restricts forward jumps to uncompleted steps. @default false */
  readonly isLinear?: boolean;
  /** Disables all step interactions. @default false */
  readonly isDisabled?: boolean;
  /** Shorthand array of step configs. */
  readonly steps?: readonly StepperStepConfig[];
  /** Accessible label for the stepper navigation landmark. @default 'Progress steps' */
  readonly 'aria-label'?: string;
  /** Slot class name overrides. */
  readonly classNames?: StepperClassNames;
  /** Additional props forwarded to internal shorthand slots. */
  readonly slotProps?: StepperSlotProps;
  /** Compound children overriding shorthand `steps`. */
  readonly children?: ReactNode;
}

/** Props for `StepperItem`. */
export interface StepperItemProps extends LiHTMLAttributes<HTMLLIElement> {
  /** 0-based step index (required in compound mode). */
  readonly step: number;
  /** Optional status override (`error`, `loading`, `completed`). */
  readonly status?: StepStatus;
  /** Disables clicking this specific step. @default false */
  readonly isDisabled?: boolean;
}

/** Props for `StepperTrigger`. */
export type StepperTriggerProps = ButtonHTMLAttributes<HTMLButtonElement>;

/** Props for `StepperIndicator`. */
export interface StepperIndicatorProps extends HTMLAttributes<HTMLSpanElement> {
  /** Custom icon or number overriding default indicator. */
  readonly children?: ReactNode;
}

/** Props for `StepperTitle`. */
export type StepperTitleProps = HTMLAttributes<HTMLSpanElement>;

/** Props for `StepperDescription`. */
export type StepperDescriptionProps = HTMLAttributes<HTMLSpanElement>;

/** Props for `StepperSeparator`. */
export type StepperSeparatorProps = HTMLAttributes<HTMLDivElement>;

/** Props for `StepperContent`. */
export interface StepperContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Keeps inactive step content mounted when true. @default false */
  readonly keepMounted?: boolean;
}
