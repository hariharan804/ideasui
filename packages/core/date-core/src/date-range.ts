import type { DatePreset, DateRange, PartialDateRange } from './date-core.types';
import type { CalendarDate, DateValue } from '@internationalized/date';

import {
  endOfMonth,
  getLocalTimeZone,
  isSameDay,
  startOfMonth,
  toCalendarDate,
  today,
} from '@internationalized/date';

/**
 * Ensures `range.start <= range.end` by swapping bounds if reversed.
 */
export function normalizeRange(start: DateValue, end: DateValue): DateRange {
  const a = toCalendarDate(start);
  const b = toCalendarDate(end);

  return a.compare(b) <= 0 ? { start: a, end: b } : { start: b, end: a };
}

/**
 * Returns `true` when `date` lies inclusively within `range` (safe for reversed hover previews).
 */
export function isDateInRange(
  date: DateValue,
  range: Readonly<PartialDateRange> | null | undefined,
): boolean {
  if (!range?.start || !range.end) {
    return false;
  }

  const normalized = normalizeRange(range.start, range.end);
  const target = toCalendarDate(date);

  return target.compare(normalized.start) >= 0 && target.compare(normalized.end) <= 0;
}

/**
 * Returns `true` when `date` matches the effective start bound of `range`.
 */
export function isRangeStart(
  date: DateValue,
  range: Readonly<PartialDateRange> | null | undefined,
): boolean {
  if (!range?.start) {
    return false;
  }

  const effectiveStart = range.end ? normalizeRange(range.start, range.end).start : range.start;

  return isSameDay(toCalendarDate(date), effectiveStart);
}

/**
 * Returns `true` when `date` matches the effective end bound of `range`.
 */
export function isRangeEnd(
  date: DateValue,
  range: Readonly<PartialDateRange> | null | undefined,
): boolean {
  if (!range?.start || !range.end) {
    return false;
  }

  const normalized = normalizeRange(range.start, range.end);

  return isSameDay(toCalendarDate(date), normalized.end);
}

/**
 * Common quick presets for single-date pickers (Today, Tomorrow, Next week).
 */
export function getDefaultPresets(
  referenceDate: CalendarDate = today(getLocalTimeZone()),
): readonly DatePreset<CalendarDate>[] {
  return [
    { id: 'today', label: 'Today', value: referenceDate },
    { id: 'tomorrow', label: 'Tomorrow', value: referenceDate.add({ days: 1 }) },
    { id: 'next-week', label: 'Next week', value: referenceDate.add({ days: 7 }) },
  ];
}

/**
 * Common quick presets for date-range pickers (Today, Last 7 days, Last 30 days, This month).
 */
export function getDefaultRangePresets(
  referenceDate: CalendarDate = today(getLocalTimeZone()),
): readonly DatePreset<DateRange>[] {
  return [
    { id: 'today', label: 'Today', value: { start: referenceDate, end: referenceDate } },
    {
      id: 'last-7-days',
      label: 'Last 7 days',
      value: { start: referenceDate.subtract({ days: 6 }), end: referenceDate },
    },
    {
      id: 'last-30-days',
      label: 'Last 30 days',
      value: { start: referenceDate.subtract({ days: 29 }), end: referenceDate },
    },
    {
      id: 'this-month',
      label: 'This month',
      value: { start: startOfMonth(referenceDate), end: endOfMonth(referenceDate) },
    },
  ];
}
