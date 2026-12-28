import type {
  CalendarDayCell,
  CalendarMonthItem,
  CalendarYearItem,
  DateConstraints,
  DateRange,
  MonthMatrixOptions,
} from './date-core.types';
import type { DateValue } from '@internationalized/date';

import {
  CalendarDate,
  endOfMonth,
  getLocalTimeZone,
  getWeeksInMonth,
  isSameDay,
  isWeekend,
  startOfMonth,
  startOfWeek,
  toCalendarDate,
  today,
} from '@internationalized/date';

import { getMonthNames } from './date-format';

const DAYS_PER_WEEK = 7;
const FIXED_GRID_WEEKS = 6;
const DECADE_SPAN = 10;

interface NormalizedConstraints {
  readonly min: CalendarDate | null;
  readonly max: CalendarDate | null;
  readonly ranges: readonly DateRange[] | null;
  readonly isDateUnavailable?: (date: CalendarDate) => boolean;
}

function normalizeConstraints(constraints: Readonly<DateConstraints>): NormalizedConstraints {
  return {
    min: constraints.minValue ? toCalendarDate(constraints.minValue) : null,
    max: constraints.maxValue ? toCalendarDate(constraints.maxValue) : null,
    ranges:
      constraints.unavailableRanges && constraints.unavailableRanges.length > 0
        ? constraints.unavailableRanges.map((range) => {
            const a = toCalendarDate(range.start);
            const b = toCalendarDate(range.end);

            return a.compare(b) <= 0 ? { start: a, end: b } : { start: b, end: a };
          })
        : null,
    isDateUnavailable: constraints.isDateUnavailable,
  };
}

function isDateDisabledNormalized(
  date: CalendarDate,
  constraints: Readonly<NormalizedConstraints>,
): boolean {
  if (constraints.min && date.compare(constraints.min) < 0) {
    return true;
  }

  if (constraints.max && date.compare(constraints.max) > 0) {
    return true;
  }

  if (constraints.ranges) {
    for (const range of constraints.ranges) {
      if (date.compare(range.start) >= 0 && date.compare(range.end) <= 0) {
        return true;
      }
    }
  }

  return constraints.isDateUnavailable ? constraints.isDateUnavailable(date) : false;
}

/**
 * Returns `true` when `date` falls outside `minValue`/`maxValue`, inside `unavailableRanges`,
 * or fails `isDateUnavailable`.
 */
export function isDateDisabled(
  date: CalendarDate,
  constraints: Readonly<DateConstraints> = {},
): boolean {
  return isDateDisabledNormalized(date, normalizeConstraints(constraints));
}

/**
 * Clamps a `CalendarDate` into `[minValue, maxValue]` when bounds are provided.
 */
export function clampDate(
  date: CalendarDate,
  minValue?: DateValue | null,
  maxValue?: DateValue | null,
): CalendarDate {
  let result = date;

  if (minValue) {
    const min = toCalendarDate(minValue);

    if (result.compare(min) < 0) {
      result = min;
    }
  }

  if (maxValue) {
    const max = toCalendarDate(maxValue);

    if (result.compare(max) > 0) {
      result = max;
    }
  }

  return result;
}

function createDayCell(
  date: CalendarDate,
  visibleMonth: number,
  todayDate: CalendarDate,
  locale: string,
  constraints: Readonly<NormalizedConstraints>,
): CalendarDayCell {
  return {
    key: date.toString(),
    date,
    day: date.day,
    isCurrentMonth: date.month === visibleMonth,
    isToday: isSameDay(date, todayDate),
    isWeekend: isWeekend(date, locale),
    isDisabled: isDateDisabledNormalized(date, constraints),
  };
}

/**
 * Builds an immutable 2D matrix of calendar week rows for the month containing `referenceDate`.
 * Uses `fixedWeeks = true` (6 × 7 = 42 cells) by default so UI height never jumps across months.
 */
export function buildMonthMatrix(
  referenceDate: DateValue,
  options: Readonly<MonthMatrixOptions> = {},
): readonly (readonly CalendarDayCell[])[] {
  const {
    locale = 'en-US',
    firstDayOfWeek,
    fixedWeeks = true,
    todayDate = today(getLocalTimeZone()),
    minValue,
    maxValue,
    unavailableRanges,
    isDateUnavailable,
  } = options;

  const target = toCalendarDate(referenceDate);
  const monthStart = startOfMonth(target);
  const gridStart = startOfWeek(monthStart, locale, firstDayOfWeek);
  const weekCount = fixedWeeks ? FIXED_GRID_WEEKS : getWeeksInMonth(target, locale, firstDayOfWeek);
  // Pre-normalize constraints once instead of converting min/max/ranges 42× per month.
  const constraints = normalizeConstraints({
    minValue,
    maxValue,
    unavailableRanges,
    isDateUnavailable,
  });

  const weeks: (readonly CalendarDayCell[])[] = [];
  let cursor = gridStart;

  for (let weekIndex = 0; weekIndex < weekCount; weekIndex += 1) {
    const row: CalendarDayCell[] = [];

    for (let dayIndex = 0; dayIndex < DAYS_PER_WEEK; dayIndex += 1) {
      row.push(createDayCell(cursor, target.month, todayDate, locale, constraints));
      cursor = cursor.add({ days: 1 });
    }

    weeks.push(row);
  }

  return weeks;
}

/**
 * Builds a single 7-day week array containing `referenceDate` — ideal for Calendar App week views.
 */
export function buildWeekDays(
  referenceDate: DateValue,
  options: Readonly<MonthMatrixOptions> = {},
): readonly CalendarDayCell[] {
  const {
    locale = 'en-US',
    firstDayOfWeek,
    todayDate = today(getLocalTimeZone()),
    minValue,
    maxValue,
    unavailableRanges,
    isDateUnavailable,
  } = options;

  const target = toCalendarDate(referenceDate);
  const weekStart = startOfWeek(target, locale, firstDayOfWeek);
  const constraints = normalizeConstraints({
    minValue,
    maxValue,
    unavailableRanges,
    isDateUnavailable,
  });

  const days: CalendarDayCell[] = [];
  let cursor = weekStart;

  for (let dayIndex = 0; dayIndex < DAYS_PER_WEEK; dayIndex += 1) {
    days.push(createDayCell(cursor, target.month, todayDate, locale, constraints));
    cursor = cursor.add({ days: 1 });
  }

  return days;
}

/**
 * Builds the 12-month selector grid for `year`, marking out-of-bounds months disabled.
 */
export function buildYearGrid(
  year: number,
  options: Readonly<{
    readonly locale?: string;
    readonly monthStyle?: 'short' | 'long';
    readonly minValue?: DateValue | null;
    readonly maxValue?: DateValue | null;
    readonly todayDate?: CalendarDate;
  }> = {},
): readonly CalendarMonthItem[] {
  const {
    locale = 'en-US',
    monthStyle = 'short',
    minValue,
    maxValue,
    todayDate = today(getLocalTimeZone()),
  } = options;

  const labels = getMonthNames(locale, monthStyle);
  const min = minValue ? toCalendarDate(minValue) : null;
  const max = maxValue ? toCalendarDate(maxValue) : null;

  return labels.map((label, index) => {
    const month = index + 1;
    const firstDay = new CalendarDate(year, month, 1);
    const lastDay = endOfMonth(firstDay);
    const isBeforeMin = min !== null && lastDay.compare(min) < 0;
    const isAfterMax = max !== null && firstDay.compare(max) > 0;

    return {
      month,
      label,
      date: firstDay,
      isCurrentMonth: todayDate.year === year && todayDate.month === month,
      isDisabled: isBeforeMin || isAfterMax,
    };
  });
}

/**
 * Builds a 12-year decade grid (previous year + 10 decade years + next year).
 */
export function buildDecadeGrid(
  referenceYear: number,
  options: Readonly<{
    readonly minValue?: DateValue | null;
    readonly maxValue?: DateValue | null;
    readonly todayDate?: CalendarDate;
  }> = {},
): readonly CalendarYearItem[] {
  const { minValue, maxValue, todayDate = today(getLocalTimeZone()) } = options;
  const decadeStart = Math.floor(referenceYear / DECADE_SPAN) * DECADE_SPAN;
  const minYear = minValue ? minValue.year : null;
  const maxYear = maxValue ? maxValue.year : null;
  const items: CalendarYearItem[] = [];

  for (let offset = -1; offset <= DECADE_SPAN; offset += 1) {
    const year = decadeStart + offset;

    items.push({
      year,
      isCurrentYear: year === todayDate.year,
      isOutsideDecade: offset < 0 || offset >= DECADE_SPAN,
      isDisabled: (minYear !== null && year < minYear) || (maxYear !== null && year > maxYear),
    });
  }

  return items;
}
