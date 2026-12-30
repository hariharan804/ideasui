import type { OverlayPlacement } from '@ideasui/overlay';
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

/** Immutable 24-hour time value used by `TimePicker`. */
export interface TimeValue {
  /** Hour in 24-hour range (`0`–`23`). */
  readonly hour: number;
  /** Minute (`0`–`59`). */
  readonly minute: number;
  /** Optional second (`0`–`59`). */
  readonly second?: number;
}

/** Accepted user input for `value`, `defaultValue`, `minTime`, or `maxTime`. */
export type TimeInput = TimeValue | string;

/** Quick preset item rendered below the time columns. */
export interface TimePreset {
  readonly id: string;
  readonly label: string;
  readonly value: TimeValue;
}

/** Visual surface variant for TimePicker trigger. */
export type TimePickerVariant = 'outline' | 'filled' | 'flushed' | 'shadow';

/** Height and typography density preset (scales trigger and popover). */
export type TimePickerSize = 'sm' | 'md' | 'lg';

/** Selection granularity (`'time'` shows hour+minute, `'hour'` shows hour only). */
export type TimePickerMode = 'time' | 'hour';

/** Position of the clock trigger icon relative to the displayed value. */
export type TimePickerIconPosition = 'start' | 'end';

/** Slot class name overrides for TimePicker. */
export interface TimePickerClassNames {
  readonly base?: string;
  readonly label?: string;
  readonly triggerWrapper?: string;
  readonly trigger?: string;
  readonly value?: string;
  readonly icon?: string;
  readonly clearButton?: string;
  readonly popover?: string;
  readonly panel?: string;
  readonly presets?: string;
  readonly presetButton?: string;
  readonly footer?: string;
  readonly description?: string;
  readonly error?: string;
}

/** Additional props forwarded to internal TimePicker slots. */
export interface TimePickerSlotProps {
  readonly label?: HTMLAttributes<HTMLLabelElement>;
  readonly triggerWrapper?: HTMLAttributes<HTMLDivElement>;
  readonly trigger?: ButtonHTMLAttributes<HTMLButtonElement>;
  readonly icon?: HTMLAttributes<HTMLSpanElement>;
  readonly clearButton?: ButtonHTMLAttributes<HTMLButtonElement>;
  readonly popover?: HTMLAttributes<HTMLElement>;
  readonly presets?: HTMLAttributes<HTMLDivElement>;
  readonly footer?: HTMLAttributes<HTMLDivElement>;
  readonly description?: HTMLAttributes<HTMLParagraphElement>;
  readonly error?: HTMLAttributes<HTMLParagraphElement>;
}

/** Props for the enterprise `TimePicker` component. */
export interface TimePickerProps {
  /** Explicit field ID (auto-generated when omitted). */
  readonly id?: string;
  /** Form field name emitted via a hidden `<input>` containing `HH:mm` or `HH:mm:ss`. */
  readonly name?: string;
  /** Visible field label. */
  readonly label?: ReactNode;
  /** Helper description text below the field. */
  readonly description?: ReactNode;
  /** Validation error message displayed when `isInvalid` is true. */
  readonly errorMessage?: ReactNode;
  /** Placeholder text when no time is selected. @default 'Select time' */
  readonly placeholder?: string;
  /** Controlled selected time (`TimeValue` or `'HH:mm'` / `'HH:mm:ss'`). */
  readonly value?: TimeInput | null;
  /** Initial uncontrolled selected time. */
  readonly defaultValue?: TimeInput | null;
  /** Fired whenever the selected time changes (or is cleared to `null`). */
  readonly onChange?: (value: TimeValue | null) => void;
  /** Controlled popover open state. */
  readonly isOpen?: boolean;
  /** Initial uncontrolled popover open state. @default false */
  readonly defaultOpen?: boolean;
  /** Fired when popover open state changes. */
  readonly onOpenChange?: (isOpen: boolean) => void;
  /** Selection mode (`'time'` for full time, `'hour'` for hour-only picking). @default 'time' */
  readonly pickerMode?: TimePickerMode;
  /** 12-hour (AM/PM) or 24-hour clock format. @default 12 */
  readonly hourCycle?: 12 | 24;
  /** Step increment for the minute column. @default 5 */
  readonly minuteStep?: number;
  /** Displays the seconds selection column. @default false */
  readonly showSeconds?: boolean;
  /** Earliest selectable time (inclusive). */
  readonly minTime?: TimeInput;
  /** Latest selectable time (inclusive). */
  readonly maxTime?: TimeInput;
  /** Custom quick presets displayed inside the popover. */
  readonly presets?: readonly TimePreset[];
  /** Displays built-in presets (09:00 AM, 12:00 PM, 02:30 PM, 05:30 PM). @default false */
  readonly showPresets?: boolean;
  /** Displays the quick "Now" button in the footer. @default true */
  readonly showNowButton?: boolean;
  /** Shows a clear (`×`) button when a time is selected. @default true */
  readonly isClearable?: boolean;
  /** Visual surface variant. @default 'outline' */
  readonly variant?: TimePickerVariant;
  /** Density size preset (scales trigger and popover columns). @default 'md' */
  readonly size?: TimePickerSize;
  /** Stretches the field to fill its container width. @default true */
  readonly fullWidth?: boolean;
  /** Custom icon rendered inside the trigger button. */
  readonly icon?: ReactNode;
  /** Placement of the trigger icon relative to the value. @default 'end' */
  readonly iconPosition?: TimePickerIconPosition;
  /** Custom icon rendered inside the clear button. */
  readonly clearIcon?: ReactNode;
  /** Preferred popover placement relative to trigger. @default 'bottom start' */
  readonly placement?: OverlayPlacement;
  /** Allows closing by clicking outside the popover. @default true */
  readonly isDismissable?: boolean;
  /** Prevents closing with the Escape key. @default false */
  readonly isKeyboardDismissDisabled?: boolean;
  /** Marks the field as required. @default false */
  readonly isRequired?: boolean;
  /** Disables interaction. @default false */
  readonly isDisabled?: boolean;
  /** Prevents changing the value while keeping it readable. @default false */
  readonly isReadOnly?: boolean;
  /** Marks the field invalid and announces `errorMessage`. @default false */
  readonly isInvalid?: boolean;
  /** Accessible label fallback when no visible `label` is rendered. */
  readonly 'aria-label'?: string;
  /** Slot class name overrides. */
  readonly classNames?: TimePickerClassNames;
  /** Additional props forwarded to internal slots. */
  readonly slotProps?: TimePickerSlotProps;
  /** Custom root class name. */
  readonly className?: string;
}
