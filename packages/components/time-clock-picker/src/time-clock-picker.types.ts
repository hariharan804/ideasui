import type { TimeClockInput, TimeClockValue } from '@ideasui/time-clock';
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

/** Visual trigger surface variant for `TimeClockPicker`. */
export type TimeClockPickerVariant = 'outline' | 'filled' | 'shadow' | 'flushed';

/** Trigger and popover clock size preset. */
export type TimeClockPickerSize = 'sm' | 'md' | 'lg';

/** Placement for the clock icon inside the trigger. */
export type TimeClockPickerIconPosition = 'start' | 'end';

/** Overlay placement relative to the trigger button. */
export type TimeClockPickerPlacement =
  'bottom' | 'bottom start' | 'bottom end' | 'top' | 'top start' | 'top end';

/** Slot class name overrides for `TimeClockPicker`. */
export interface TimeClockPickerClassNames {
  readonly base?: string;
  readonly label?: string;
  readonly triggerWrapper?: string;
  readonly trigger?: string;
  readonly value?: string;
  readonly icon?: string;
  readonly clearButton?: string;
  readonly description?: string;
  readonly error?: string;
  readonly popover?: string;
  readonly clockWrap?: string;
  readonly footer?: string;
  readonly applyButton?: string;
  readonly cancelButton?: string;
}

/** Additional HTML attributes forwarded to internal `TimeClockPicker` slots. */
export interface TimeClockPickerSlotProps {
  readonly label?: HTMLAttributes<HTMLLabelElement>;
  readonly triggerWrapper?: HTMLAttributes<HTMLDivElement>;
  readonly trigger?: ButtonHTMLAttributes<HTMLButtonElement>;
  readonly icon?: HTMLAttributes<HTMLSpanElement>;
  readonly clearButton?: ButtonHTMLAttributes<HTMLButtonElement>;
  readonly description?: HTMLAttributes<HTMLParagraphElement>;
  readonly error?: HTMLAttributes<HTMLParagraphElement>;
  readonly popover?: HTMLAttributes<HTMLDivElement>;
  readonly footer?: HTMLAttributes<HTMLDivElement>;
  readonly applyButton?: ButtonHTMLAttributes<HTMLButtonElement>;
  readonly cancelButton?: ButtonHTMLAttributes<HTMLButtonElement>;
}

/** Props for `@ideasui/time-clock-picker` (trigger + floating `TimeClock` popover). */
export interface TimeClockPickerProps {
  /** Custom trigger element id (auto-generated if omitted). */
  readonly id?: string;
  /** Emits a hidden `<input type="hidden" name={name}>` with `HH:mm` ISO value for forms. */
  readonly name?: string;
  /** Visible form field label. */
  readonly label?: ReactNode;
  /** Helper description displayed below the trigger when valid. */
  readonly description?: ReactNode;
  /** Validation error message displayed when `isInvalid` is true. */
  readonly errorMessage?: ReactNode;
  /** Placeholder text when no time is selected. @default 'Select time' */
  readonly placeholder?: string;
  /** Controlled selected time (`TimeClockValue` or `'HH:mm'`). */
  readonly value?: TimeClockInput | null;
  /** Uncontrolled initial selected time. */
  readonly defaultValue?: TimeClockInput | null;
  /** Fired when the time changes (or clears to `null`). */
  readonly onChange?: (value: TimeClockValue | null) => void;
  /** Controlled popover open state. */
  readonly isOpen?: boolean;
  /** Uncontrolled initial popover open state. @default false */
  readonly defaultOpen?: boolean;
  /** Fired when the popover opens or closes. */
  readonly onOpenChange?: (open: boolean) => void;
  /** 12h single ring with AM/PM toggle or 24h dual concentric ring. @default 12 */
  readonly hourCycle?: 12 | 24;
  /** Minute snap step (`1`, `5`, `10`, `15`, `30`). @default 5 */
  readonly minuteStep?: number;
  /** Inclusive minimum selectable time. */
  readonly minTime?: TimeClockInput;
  /** Inclusive maximum selectable time. */
  readonly maxTime?: TimeClockInput;
  /** Automatically advances from hour dial to minute dial. @default true */
  readonly autoAdvance?: boolean;
  /** Shows a quick *Now* button inside the clock footer. @default false */
  readonly showNowButton?: boolean;
  /** Deferred commit mode: displays Cancel / OK footer buttons inside the popover. @default false */
  readonly showApplyButton?: boolean;
  /** Label for the Apply/OK button when `showApplyButton` is enabled. @default 'OK' */
  readonly applyLabel?: ReactNode;
  /** Label for the Cancel button when `showApplyButton` is enabled. @default 'Cancel' */
  readonly cancelLabel?: ReactNode;
  /** Closes the popover when minute selection finishes (ignored when `showApplyButton` is true). @default true */
  readonly shouldCloseOnSelect?: boolean;
  /** Visual trigger surface variant. @default 'outline' */
  readonly variant?: TimeClockPickerVariant;
  /** Trigger and popover clock size preset. @default 'md' */
  readonly size?: TimeClockPickerSize;
  /** Stretches trigger to full parent width. @default true */
  readonly fullWidth?: boolean;
  /** Custom clock icon rendered in the trigger. */
  readonly icon?: ReactNode;
  /** Positions the trigger icon at the logical start or end edge. @default 'end' */
  readonly iconPosition?: TimeClockPickerIconPosition;
  /** Custom clear icon shown inside the clear button. */
  readonly clearIcon?: ReactNode;
  /** Shows the clear button when a time is selected. @default true */
  readonly isClearable?: boolean;
  /** Popover placement relative to the trigger. @default 'bottom start' */
  readonly placement?: TimeClockPickerPlacement;
  /** Allows closing the popover by clicking outside. @default true */
  readonly isDismissable?: boolean;
  /** Disables closing the popover with Escape. @default false */
  readonly isKeyboardDismissDisabled?: boolean;
  /** Allows typing or pasting time strings (e.g. `09:30`, `9:30 PM`, `14:45`) directly in the field. @default false */
  readonly allowInput?: boolean;
  /** Marks the field as required. @default false */
  readonly isRequired?: boolean;
  /** Disables all interaction. @default false */
  readonly isDisabled?: boolean;
  /** Keeps readout visible without allowing edits. @default false */
  readonly isReadOnly?: boolean;
  /** Marks the field as invalid and shows `errorMessage`. @default false */
  readonly isInvalid?: boolean;
  /** Accessible label for the trigger when no visible `label` is provided. */
  readonly 'aria-label'?: string;
  /** Slot class name overrides. */
  readonly classNames?: TimeClockPickerClassNames;
  /** Additional HTML attributes forwarded to internal slots. */
  readonly slotProps?: TimeClockPickerSlotProps;
  /** Custom root class name. */
  readonly className?: string;
}
