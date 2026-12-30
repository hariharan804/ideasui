import type { CalendarDate, CalendarDayCell, DateConstraints, DateRange } from '@ideasui/date-core';

import { formatDate, isDateDisabled, normalizeRange } from '@ideasui/date-core';

const MS_PER_DAY = 86_400_000;

/** Packs a calendar date into a comparable integer (`YYYYMMDD`) for O(1) range checks. */
export function toDateInt(date: CalendarDate): number {
  return date.year * 10_000 + date.month * 100 + date.day;
}

/** Integer bounds used across all visible day cells without per-cell allocation. */
export interface RangeBounds {
  readonly startInt: number;
  readonly endInt: number;
  readonly isPreview: boolean;
}

export function computeRangeBounds(
  value: DateRange | null,
  anchorDate: CalendarDate | null,
  hoveredDate: CalendarDate | null,
): RangeBounds | null {
  if (anchorDate) {
    const activeEnd = hoveredDate ?? anchorDate;
    const normalized = normalizeRange(anchorDate, activeEnd);

    return {
      startInt: toDateInt(normalized.start),
      endInt: toDateInt(normalized.end),
      isPreview: true,
    };
  }

  if (!value) {
    return null;
  }

  const normalized = normalizeRange(value.start, value.end);

  return {
    startInt: toDateInt(normalized.start),
    endInt: toDateInt(normalized.end),
    isPreview: false,
  };
}

/** Returns inclusive day count between two dates (same day = 1). */
export function getSpanDays(a: CalendarDate, b: CalendarDate): number {
  const startUtc = Date.UTC(a.year, a.month - 1, a.day);
  const endUtc = Date.UTC(b.year, b.month - 1, b.day);

  return Math.round(Math.abs(endUtc - startUtc) / MS_PER_DAY) + 1;
}

function rangesOverlap(aStart: number, aEnd: number, bStart: number, bEnd: number): boolean {
  return aStart <= bEnd && bStart <= aEnd;
}

/**
 * Returns true if any date strictly inside or on `[start, end]` is unavailable.
 * Uses O(1)/O(k) interval checks for `minValue`, `maxValue`, and `unavailableRanges`,
 * only iterating day-by-day when a custom `isDateUnavailable` callback is provided.
 */
export function hasUnavailableDateInRange(
  range: DateRange,
  constraints: Readonly<DateConstraints>,
): boolean {
  const startInt = toDateInt(range.start);
  const endInt = toDateInt(range.end);

  if (constraints.minValue && startInt < toDateInt(constraints.minValue as CalendarDate)) {
    return true;
  }
  if (constraints.maxValue && endInt > toDateInt(constraints.maxValue as CalendarDate)) {
    return true;
  }
  if (constraints.unavailableRanges) {
    for (const blocked of constraints.unavailableRanges) {
      const bStart = toDateInt(blocked.start as CalendarDate);
      const bEnd = toDateInt(blocked.end as CalendarDate);

      if (rangesOverlap(startInt, endInt, bStart, bEnd)) {
        return true;
      }
    }
  }
  if (!constraints.isDateUnavailable) {
    return false;
  }

  let cursor = range.start;

  while (toDateInt(cursor) <= endInt) {
    if (isDateDisabled(cursor, constraints)) {
      return true;
    }
    cursor = cursor.add({ days: 1 });
  }

  return false;
}

export function getWeekdayHeaders(
  weekdays: readonly string[],
  cells: readonly CalendarDayCell[],
): readonly { readonly id: string; readonly label: string }[] {
  return weekdays.map((label, offset) => ({
    id: cells[offset]?.key ?? label,
    label,
  }));
}

export function formatRangeStatus(
  value: DateRange | null,
  anchorDate: CalendarDate | null,
  locale: string,
): string {
  if (anchorDate) {
    return `Start: ${formatDate(anchorDate, locale)} — select end date`;
  }
  if (!value) {
    return 'Select start and end dates';
  }
  const normalized = normalizeRange(value.start, value.end);
  const nights = Math.max(0, getSpanDays(normalized.start, normalized.end) - 1);
  const label = nights === 1 ? '1 night' : `${nights} nights`;

  return `${formatDate(normalized.start, locale)} – ${formatDate(normalized.end, locale)} (${label})`;
}

export function getMonthGridColsClass(visibleMonths: 1 | 2 | 3): string {
  if (visibleMonths === 3) {
    return 'grid-cols-3';
  }
  if (visibleMonths === 2) {
    return 'grid-cols-2';
  }

  return 'grid-cols-1';
}
