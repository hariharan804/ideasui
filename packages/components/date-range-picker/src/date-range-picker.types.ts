import type {
  DateConstraints,
  DateInput,
  DatePreset,
  DateRange,
  FirstDayOfWeek,
} from '@ideasui/date-core';
import type { RangeCalendarProps } from '@ideasui/range-calendar';
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

/** Visual trigger surface variant for `DateRangePicker`. */
export type DateRangePickerVariant = 'outline' | 'filled' | 'shadow' | 'flushed';

/** Trigger and popover size preset. */
export type DateRangePickerSize = 'sm' | 'md' | 'lg';

/** Placement for the calendar icon inside the trigger. */
export type DateRangePickerIconPosition = 'start' | 'end';

/** Overlay placement relative to the trigger button. */
export type DateRangePickerPlacement =
  'bottom' | 'bottom start' | 'bottom end' | 'top' | 'top start' | 'top end';

/** Slot class name overrides for `DateRangePicker`. */
export interface DateRangePickerClassNames {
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
  readonly popoverBody?: string;
  readonly presets?: string;
  readonly presetButton?: string;
  readonly calendarWrap?: string;
  readonly footer?: string;
  readonly footerSummary?: string;
  readonly applyButton?: string;
  readonly cancelButton?: string;
}

/** Additional HTML attributes forwarded to internal `DateRangePicker` slots. */
export interface DateRangePickerSlotProps {
  readonly label?: HTMLAttributes<HTMLLabelElement>;
  readonly triggerWrapper?: HTMLAttributes<HTMLDivElement>;
  readonly trigger?: ButtonHTMLAttributes<HTMLButtonElement>;
  readonly icon?: HTMLAttributes<HTMLSpanElement>;
  readonly clearButton?: ButtonHTMLAttributes<HTMLButtonElement>;
  readonly description?: HTMLAttributes<HTMLParagraphElement>;
  readonly error?: HTMLAttributes<HTMLParagraphElement>;
  readonly popover?: HTMLAttributes<HTMLDivElement>;
  readonly presets?: HTMLAttributes<HTMLDivElement>;
  readonly footer?: HTMLAttributes<HTMLDivElement>;
  readonly applyButton?: ButtonHTMLAttributes<HTMLButtonElement>;
  readonly cancelButton?: ButtonHTMLAttributes<HTMLButtonElement>;
}

/** Props for `@ideasui/date-range-picker`. */
export interface DateRangePickerProps extends DateConstraints {
  /** Custom trigger element id (auto-generated if omitted). */
  readonly id?: string;
  /** Emits `<input name="{name}-start">` and `<input name="{name}-end">` hidden ISO inputs. */
  readonly name?: string;
  /** Visible form field label. */
  readonly label?: ReactNode;
  /** Helper description shown below the trigger when valid. */
  readonly description?: ReactNode;
  /** Validation error message shown when `isInvalid` is true. */
  readonly errorMessage?: ReactNode;
  /** Placeholder text when no range is selected. @default 'Select date range' */
  readonly placeholder?: string;
  /** Controlled selected date range. */
  readonly value?: DateRange | null;
  /** Uncontrolled initial selected date range. */
  readonly defaultValue?: DateRange | null;
  /** Fired when a range is selected (or confirmed via Apply) or cleared. */
  readonly onChange?: (range: DateRange | null) => void;
  /** Controlled popover open state. */
  readonly isOpen?: boolean;
  /** Uncontrolled initial open state. @default false */
  readonly defaultOpen?: boolean;
  /** Fired when the popover opens or closes. */
  readonly onOpenChange?: (open: boolean) => void;
  /** Number of consecutive months shown inside the popover. @default 2 */
  readonly visibleMonths?: 1 | 2;
  /** Initial focused month when opening the popover. */
  readonly defaultFocusedDate?: DateInput;
  /** Steps by 1 month (`'single'`) or by `visibleMonths` (`'visible'`). @default 'single' */
  readonly pageBehavior?: RangeCalendarProps['pageBehavior'];
  /** Minimum inclusive span in days. */
  readonly minSpanDays?: number;
  /** Maximum inclusive span in days. */
  readonly maxSpanDays?: number;
  /** Allows ranges to span across unavailable dates. @default false */
  readonly allowsNonContiguousRanges?: boolean;
  /** Custom range shortcut presets displayed in a scrollable sidebar. */
  readonly presets?: readonly DatePreset<DateRange>[];
  /** Enables built-in presets (*Today*, *Last 7 days*, *Last 30 days*, *This month*). @default false */
  readonly showPresets?: boolean;
  /** Deferred commit mode: renders Cancel / Apply footer buttons. @default false */
  readonly showApplyButton?: boolean;
  /** Label for the Apply button when `showApplyButton` is enabled. @default 'Apply' */
  readonly applyLabel?: ReactNode;
  /** Label for the Cancel button when `showApplyButton` is enabled. @default 'Cancel' */
  readonly cancelLabel?: ReactNode;
  /** Visual trigger surface variant. @default 'outline' */
  readonly variant?: DateRangePickerVariant;
  /** Trigger and popover size preset. @default 'md' */
  readonly size?: DateRangePickerSize;
  /** Stretches trigger to full parent width. @default true */
  readonly fullWidth?: boolean;
  /** Custom calendar icon rendered in the trigger. */
  readonly icon?: ReactNode;
  /** Positions the trigger icon at the logical start or end edge. @default 'end' */
  readonly iconPosition?: DateRangePickerIconPosition;
  /** Custom clear icon shown inside the clear button. */
  readonly clearIcon?: ReactNode;
  /** Shows the clear button when a range is selected. @default true */
  readonly isClearable?: boolean;
  /** Closes the popover once a complete range is picked (ignored when `showApplyButton` is true). @default true */
  readonly shouldCloseOnSelect?: boolean;
  /** Popover placement relative to the trigger. @default 'bottom start' */
  readonly placement?: DateRangePickerPlacement;
  /** Allows closing the popover by clicking outside. @default true */
  readonly isDismissable?: boolean;
  /** Disables closing the popover with Escape. @default false */
  readonly isKeyboardDismissDisabled?: boolean;
  /** BCP-47 locale for range formatting and calendar headers. @default 'en-US' */
  readonly locale?: string;
  /** Overrides locale default first day of week. */
  readonly firstDayOfWeek?: FirstDayOfWeek;
  /** Custom `Intl.DateTimeFormatOptions` for the trigger readout. */
  readonly formatOptions?: Intl.DateTimeFormatOptions;
  /** Custom day cell renderer forwarded to `RangeCalendar`. */
  readonly renderDay?: RangeCalendarProps['renderDay'];
  /** Allows typing or pasting date ranges (e.g. `2026-12-10 - 2026-12-18`) directly in the field. @default false */
  readonly allowInput?: boolean;
  /** Marks the field as required. @default false */
  readonly isRequired?: boolean;
  /** Disables all interaction. @default false */
  readonly isDisabled?: boolean;
  /** Prevents changing the range while keeping the readout visible. @default false */
  readonly isReadOnly?: boolean;
  /** Marks the field as invalid and shows `errorMessage`. @default false */
  readonly isInvalid?: boolean;
  /** Accessible label for the trigger when no visible `label` is provided. */
  readonly 'aria-label'?: string;
  /** Slot class name overrides. */
  readonly classNames?: DateRangePickerClassNames;
  /** Additional HTML attributes forwarded to internal slots. */
  readonly slotProps?: DateRangePickerSlotProps;
  /** Custom root class name. */
  readonly className?: string;
}
