import type {
  CalendarDate,
  CalendarDayCell,
  DateConstraints,
  DateInput,
  DatePreset,
  FirstDayOfWeek,
} from '@ideasui/date-core';
import type { OverlayPlacement } from '@ideasui/overlay';
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

/** Visual style variant for the DatePicker trigger surface. */
export type DatePickerVariant = 'outline' | 'filled' | 'flushed' | 'shadow';

/** Height and typography density preset (scales both trigger and popover). */
export type DatePickerSize = 'sm' | 'md' | 'lg';

/** Granularity mode controlling which calendar views are selectable and how the value displays. */
export type DatePickerMode = 'date' | 'day' | 'month' | 'year' | 'day-month' | 'month-year';

/** Position of the calendar trigger icon relative to the displayed value. */
export type DatePickerIconPosition = 'start' | 'end';

/** Slot class name overrides for DatePicker. */
export interface DatePickerClassNames {
  readonly base?: string;
  readonly label?: string;
  readonly triggerWrapper?: string;
  readonly trigger?: string;
  readonly value?: string;
  readonly icon?: string;
  readonly clearButton?: string;
  readonly popover?: string;
  readonly presets?: string;
  readonly presetButton?: string;
  readonly calendar?: string;
  readonly calendarHeader?: string;
  readonly headerTitle?: string;
  readonly navButton?: string;
  readonly cell?: string;
  readonly dayTooltip?: string;
  readonly footer?: string;
  readonly description?: string;
  readonly error?: string;
}

/** Additional props forwarded to internal DatePicker slots. */
export interface DatePickerSlotProps {
  readonly label?: HTMLAttributes<HTMLLabelElement>;
  readonly triggerWrapper?: HTMLAttributes<HTMLDivElement>;
  readonly trigger?: ButtonHTMLAttributes<HTMLButtonElement>;
  readonly icon?: HTMLAttributes<HTMLSpanElement>;
  readonly clearButton?: ButtonHTMLAttributes<HTMLButtonElement>;
  readonly popover?: HTMLAttributes<HTMLElement>;
  readonly presets?: HTMLAttributes<HTMLDivElement>;
  readonly calendar?: HTMLAttributes<HTMLDivElement>;
  readonly footer?: HTMLAttributes<HTMLDivElement>;
  readonly description?: HTMLAttributes<HTMLParagraphElement>;
  readonly error?: HTMLAttributes<HTMLParagraphElement>;
}

/** Props for the enterprise `DatePicker` component. */
export interface DatePickerProps extends DateConstraints {
  /** Explicit field ID (auto-generated when omitted). */
  readonly id?: string;
  /** Form field name emitted via a hidden `<input>` containing ISO `YYYY-MM-DD`. */
  readonly name?: string;
  /** Visible field label. */
  readonly label?: ReactNode;
  /** Helper description text below the field. */
  readonly description?: ReactNode;
  /** Validation error message displayed when `isInvalid` is true. */
  readonly errorMessage?: ReactNode;
  /** Placeholder text shown when no date is selected. @default 'Select date' */
  readonly placeholder?: string;
  /** Controlled selected date (`CalendarDate`, `DateValue`, JS `Date`, or ISO `YYYY-MM-DD`). */
  readonly value?: DateInput | null;
  /** Uncontrolled initial selected date. */
  readonly defaultValue?: DateInput | null;
  /** Fired whenever the selected date changes (or is cleared to `null`). */
  readonly onChange?: (value: CalendarDate | null) => void;
  /** Controlled popover open state. */
  readonly isOpen?: boolean;
  /** Initial uncontrolled popover open state. @default false */
  readonly defaultOpen?: boolean;
  /** Fired when popover open state changes. */
  readonly onOpenChange?: (isOpen: boolean) => void;
  /** Granularity mode (`date`, `day`, `month`, `year`, `day-month`, `month-year`). @default 'date' */
  readonly pickerMode?: DatePickerMode;
  /** Visual surface variant. @default 'outline' */
  readonly variant?: DatePickerVariant;
  /** Density size preset (scales trigger and popover calendar). @default 'md' */
  readonly size?: DatePickerSize;
  /** Stretches the field to fill its container width. @default true */
  readonly fullWidth?: boolean;
  /** Custom icon rendered inside the trigger button. */
  readonly icon?: ReactNode;
  /** Placement of the trigger icon relative to the value. @default 'end' */
  readonly iconPosition?: DatePickerIconPosition;
  /** Custom icon rendered inside the clear button. */
  readonly clearIcon?: ReactNode;
  /** BCP-47 locale for month names, weekday headers, and formatted value. @default 'en-US' */
  readonly locale?: string;
  /** Explicit start day of week override (`'sun'`–`'sat'`). */
  readonly firstDayOfWeek?: FirstDayOfWeek;
  /** Custom `Intl.DateTimeFormatOptions` for the displayed selected date. */
  readonly formatOptions?: Intl.DateTimeFormatOptions;
  /** Always render 6 week rows to prevent popover height jump across months. @default true */
  readonly fixedWeeks?: boolean;
  /** Quick preset options rendered alongside the calendar. */
  readonly presets?: readonly DatePreset<CalendarDate>[];
  /** Shows the built-in Today / Tomorrow / Next week presets when no `presets` array is passed. @default false */
  readonly showPresets?: boolean;
  /** Shows a quick "Today" action button in the calendar footer. @default true */
  readonly showTodayButton?: boolean;
  /** Shows a clear (`×`) button when a date is selected. @default true */
  readonly isClearable?: boolean;
  /** Automatically closes the popover after selecting a date. @default true */
  readonly shouldCloseOnSelect?: boolean;
  /** Preferred popover placement relative to trigger. @default 'bottom start' */
  readonly placement?: OverlayPlacement;
  /** Allows closing by clicking outside the popover. @default true */
  readonly isDismissable?: boolean;
  /** Prevents closing with the Escape key. @default false */
  readonly isKeyboardDismissDisabled?: boolean;
  /** Custom day cell renderer (ideal for event dots/badges in Calendar apps). */
  readonly renderDay?: (
    cell: CalendarDayCell,
    state: { readonly isSelected: boolean },
  ) => ReactNode;
  /**
   * Returns optional event title/details displayed in a mobile-touch-friendly preview bar
   * inside the calendar popover on hover, focus, or tap.
   */
  readonly getDayTooltip?: (cell: CalendarDayCell) => ReactNode;
  /** Allows typing or pasting date strings (e.g. `2026-12-28`, `12/28/2026`) directly in the field. @default false */
  readonly allowInput?: boolean;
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
  readonly classNames?: DatePickerClassNames;
  /** Additional props forwarded to internal slots. */
  readonly slotProps?: DatePickerSlotProps;
  /** Custom root class name. */
  readonly className?: string;
}
