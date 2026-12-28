import type { CalendarDate, DateValue } from '@internationalized/date';

/** Day-of-week identifier used for calendar grid start alignment. */
export type FirstDayOfWeek = 'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat';

/** Active view granularity for calendar navigation headers. */
export type CalendarView = 'day' | 'month' | 'year';

/** Selection mode supported by calendar grids and pickers. */
export type DateSelectionMode = 'single' | 'range';

/** Accepted user input types for adapter functions. */
export type DateInput = DateValue | Date | string;

/** Immutable inclusive date range using `CalendarDate` values. */
export interface DateRange {
  /** Start date of the range (inclusive). */
  readonly start: CalendarDate;
  /** End date of the range (inclusive). */
  readonly end: CalendarDate;
}

/** Partial range while user is mid-selection (or hovering preview). */
export interface PartialDateRange {
  readonly start?: CalendarDate | null;
  readonly end?: CalendarDate | null;
}

/** Predicate returning `true` when a given calendar date should be disabled. */
export type DisabledDateRule = (date: CalendarDate) => boolean;

/** Constraint options shared across utilities and headless hooks. */
export interface DateConstraints {
  /** Earliest selectable date (inclusive). */
  readonly minValue?: DateValue | null;
  /** Latest selectable date (inclusive). */
  readonly maxValue?: DateValue | null;
  /** Custom predicate disabling specific dates (e.g., holidays, weekends). */
  readonly isDateUnavailable?: DisabledDateRule;
  /** Inclusive ranges marked unavailable. */
  readonly unavailableRanges?: readonly DateRange[];
}

/** Single precomputed day cell returned by `buildMonthMatrix` / `buildWeekDays`. */
export interface CalendarDayCell {
  /** Stable ISO date key (`YYYY-MM-DD`) ideal for React `key` and event lookup maps. */
  readonly key: string;
  /** Immutable `@internationalized/date` value. */
  readonly date: CalendarDate;
  /** Numeric day of month (`1`–`31`). */
  readonly day: number;
  /** `true` when this cell belongs to the currently visible month. */
  readonly isCurrentMonth: boolean;
  /** `true` when this cell matches today in the resolved timezone. */
  readonly isToday: boolean;
  /** `true` when this cell falls on a locale weekend. */
  readonly isWeekend: boolean;
  /** `true` when disabled by `minValue`, `maxValue`, `unavailableRanges`, or `isDateUnavailable`. */
  readonly isDisabled: boolean;
}

/** Precomputed month option returned by `buildYearGrid`. */
export interface CalendarMonthItem {
  readonly month: number;
  readonly label: string;
  readonly date: CalendarDate;
  readonly isCurrentMonth: boolean;
  readonly isDisabled: boolean;
}

/** Precomputed year option returned by `buildDecadeGrid`. */
export interface CalendarYearItem {
  readonly year: number;
  readonly isCurrentYear: boolean;
  readonly isOutsideDecade: boolean;
  readonly isDisabled: boolean;
}

/** Quick preset item for DatePicker / DateRangePicker menus. */
export interface DatePreset<TValue = CalendarDate> {
  readonly id: string;
  readonly label: string;
  readonly value: TValue;
}

/** Options controlling `buildMonthMatrix`. */
export interface MonthMatrixOptions extends DateConstraints {
  /** BCP-47 locale tag (e.g. `'en-US'`, `'en-IN'`, `'ar-SA'`). @default 'en-US' */
  readonly locale?: string;
  /** Explicit first day of week override. */
  readonly firstDayOfWeek?: FirstDayOfWeek;
  /** Always return 6 rows (42 cells) to prevent vertical layout shift between months. @default true */
  readonly fixedWeeks?: boolean;
  /** Optional explicit "today" override for deterministic SSR/tests. */
  readonly todayDate?: CalendarDate;
}

/** Options for `useCalendarNavigation`. */
export interface UseCalendarNavigationOptions extends MonthMatrixOptions {
  /** Controlled focused date determining the visible month/year. */
  readonly focusedDate?: DateValue;
  /** Initial uncontrolled focused date (defaults to today). */
  readonly defaultFocusedDate?: DateValue;
  /** Fired when the user navigates to a new month/year/date. */
  readonly onFocusChange?: (date: CalendarDate) => void;
  /** Controlled view mode (`'day' | 'month' | 'year'`). */
  readonly view?: CalendarView;
  /** Initial uncontrolled view mode. @default 'day' */
  readonly defaultView?: CalendarView;
  /** Fired when the active calendar view changes. */
  readonly onViewChange?: (view: CalendarView) => void;
}

/** Options for `useDateSelection`. */
export interface UseDateSelectionOptions extends DateConstraints {
  /** Controlled selected date. */
  readonly value?: DateValue | null;
  /** Initial uncontrolled selected date. */
  readonly defaultValue?: DateValue | null;
  /** Fired when selected date changes (or cleared to `null`). */
  readonly onChange?: (value: CalendarDate | null) => void;
  /** Disables selection mutations. @default false */
  readonly isDisabled?: boolean;
  /** Prevents selection mutations while keeping value readable. @default false */
  readonly isReadOnly?: boolean;
  /** Allows clicking the already-selected date again to clear it. @default false */
  readonly allowDeselect?: boolean;
}

/** Options for `useRangeSelection`. */
export interface UseRangeSelectionOptions extends DateConstraints {
  /** Controlled selected range. */
  readonly value?: DateRange | null;
  /** Initial uncontrolled selected range. */
  readonly defaultValue?: DateRange | null;
  /** Fired when a complete range is selected (or cleared to `null`). */
  readonly onChange?: (range: DateRange | null) => void;
  /** Disables selection mutations. @default false */
  readonly isDisabled?: boolean;
  /** Prevents selection mutations while keeping range readable. @default false */
  readonly isReadOnly?: boolean;
}
