import type {
  CalendarDate,
  CalendarDayCell,
  DateConstraints,
  DateInput,
  DateRange,
  FirstDayOfWeek,
} from '@ideasui/date-core';
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

/** Visual container surface variant for `RangeCalendar`. */
export type RangeCalendarVariant = 'bordered' | 'surface' | 'shadow' | 'flat';

/** Density preset scaling month headers, weekdays, and cells. */
export type RangeCalendarSize = 'sm' | 'md' | 'lg';

/** Controls how prev/next navigation steps visible months. */
export type RangeCalendarPageBehavior = 'single' | 'visible';

/** Day state passed to custom `renderDay` callback. */
export interface RangeCalendarDayState {
  readonly isStart: boolean;
  readonly isEnd: boolean;
  readonly isSingle: boolean;
  readonly isInRange: boolean;
  readonly isPreview: boolean;
  readonly isSelected: boolean;
}

/** Slot class name overrides for `RangeCalendar`. */
export interface RangeCalendarClassNames {
  readonly base?: string;
  readonly header?: string;
  readonly titles?: string;
  readonly title?: string;
  readonly navButton?: string;
  readonly months?: string;
  readonly month?: string;
  readonly monthTitle?: string;
  readonly weekdays?: string;
  readonly weekday?: string;
  readonly grid?: string;
  readonly cell?: string;
  readonly footer?: string;
  readonly status?: string;
  readonly clearButton?: string;
}

/** Additional HTML attributes forwarded to internal `RangeCalendar` slots. */
export interface RangeCalendarSlotProps {
  readonly base?: HTMLAttributes<HTMLDivElement>;
  readonly header?: HTMLAttributes<HTMLDivElement>;
  readonly navButton?: ButtonHTMLAttributes<HTMLButtonElement>;
  readonly months?: HTMLAttributes<HTMLDivElement>;
  readonly grid?: HTMLAttributes<HTMLDivElement>;
  readonly footer?: HTMLAttributes<HTMLDivElement>;
  readonly clearButton?: ButtonHTMLAttributes<HTMLButtonElement>;
}

/** Props for the standalone inline multi-month `RangeCalendar` component. */
export interface RangeCalendarProps extends DateConstraints {
  /** Controlled selected range (`{ start, end }`). */
  readonly value?: DateRange | null;
  /** Uncontrolled initial selected range. */
  readonly defaultValue?: DateRange | null;
  /** Fired once a complete range is chosen (auto-normalized so `start <= end`) or cleared. */
  readonly onChange?: (range: DateRange | null) => void;
  /** Number of consecutive months displayed side by side. @default 2 */
  readonly visibleMonths?: 1 | 2 | 3;
  /** Controlled visible focus date (controls the first displayed month). */
  readonly focusedDate?: DateInput;
  /** Uncontrolled initial visible focus date. */
  readonly defaultFocusedDate?: DateInput;
  /** Fired on prev/next navigation. */
  readonly onFocusChange?: (date: CalendarDate) => void;
  /** Steps by 1 month (`'single'`) or by `visibleMonths` (`'visible'`). @default 'single' */
  readonly pageBehavior?: RangeCalendarPageBehavior;
  /** Minimum inclusive span in days (e.g. `2` requires at least 2 days / 1 night). */
  readonly minSpanDays?: number;
  /** Maximum inclusive span in days (e.g. `14` caps selection to 14 days). */
  readonly maxSpanDays?: number;
  /** Allows ranges to span across unavailable/blackout dates. @default false */
  readonly allowsNonContiguousRanges?: boolean;
  /** Always render 6 week rows per month so side-by-side months align cleanly. @default true */
  readonly fixedWeeks?: boolean;
  /** Renders leading/trailing days from adjacent months. @default false */
  readonly showOutsideDays?: boolean;
  /** Shows the footer bar with selected range summary and clear button. @default true */
  readonly showFooter?: boolean;
  /** BCP-47 locale for localized month titles, weekdays, and weekend rules. @default 'en-US' */
  readonly locale?: string;
  /** Overrides locale default start day of week (`'sun'`–`'sat'`). */
  readonly firstDayOfWeek?: FirstDayOfWeek;
  /** Custom day cell renderer (e.g. nightly pricing or availability heatmaps). */
  readonly renderDay?: (cell: CalendarDayCell, state: RangeCalendarDayState) => ReactNode;
  /** Visual container surface variant. @default 'bordered' */
  readonly variant?: RangeCalendarVariant;
  /** Density size preset. @default 'md' */
  readonly size?: RangeCalendarSize;
  /** Stretches the calendar to fill its parent container width. @default false */
  readonly fullWidth?: boolean;
  /** Disables all interaction. @default false */
  readonly isDisabled?: boolean;
  /** Keeps calendar visible and navigable without modifying selection. @default false */
  readonly isReadOnly?: boolean;
  /** Accessible label describing the range calendar. @default 'Date range calendar' */
  readonly 'aria-label'?: string;
  /** Slot class name overrides. */
  readonly classNames?: RangeCalendarClassNames;
  /** Additional props forwarded to internal slots. */
  readonly slotProps?: RangeCalendarSlotProps;
  /** Custom root class name. */
  readonly className?: string;
}
