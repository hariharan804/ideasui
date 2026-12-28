import type { CalendarEvent, CalendarViewMode } from './calendar.types';
import type {
  CalendarDate,
  CalendarDayCell,
  CalendarMonthItem,
  CalendarView,
  CalendarYearItem,
} from '@ideasui/date-core';

export const EVENT_DOT_COLORS: Readonly<Record<NonNullable<CalendarEvent['color']>, string>> = {
  primary: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  info: 'bg-info',
};

export const EMPTY_EVENTS: readonly CalendarEvent[] = [];

/** Indexes calendar events once in O(n) by ISO date string for O(1) day-cell lookup. */
export function buildEventsMap(
  events?: readonly CalendarEvent[],
): ReadonlyMap<string, readonly CalendarEvent[]> {
  const map = new Map<string, CalendarEvent[]>();

  if (!events || events.length === 0) {
    return map;
  }

  for (const event of events) {
    const bucket = map.get(event.date);

    if (bucket) {
      bucket.push(event);
    } else {
      map.set(event.date, [event]);
    }
  }

  return map;
}

/** Computes the ISO-8601 week number (1–53) for a given `CalendarDate`. */
export function getISOWeekNumber(date: CalendarDate): number {
  const utc = new Date(Date.UTC(date.year, date.month - 1, date.day));
  const dayNum = utc.getUTCDay() || 7;

  utc.setUTCDate(utc.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));

  return Math.ceil(((utc.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7);
}

export function mapToCoreView(view: CalendarViewMode): CalendarView {
  if (view === 'year') {
    return 'month';
  }
  if (view === 'decade') {
    return 'year';
  }

  return 'day';
}

export function getNextCalendarView(view: CalendarViewMode): CalendarViewMode {
  if (view === 'month' || view === 'week') {
    return 'year';
  }
  if (view === 'year') {
    return 'decade';
  }

  return 'month';
}

export function getCalendarHeaderLabel(
  view: CalendarViewMode,
  monthLabel: string,
  focusedDate: CalendarDate,
  years: readonly CalendarYearItem[],
): string {
  if (view === 'year') {
    return String(focusedDate.year);
  }
  if (view === 'decade' && years.length >= 11) {
    return `${years[1]?.year ?? focusedDate.year} – ${years[10]?.year ?? focusedDate.year}`;
  }

  return monthLabel;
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

export interface CalendarPeriodItem {
  readonly key: number;
  readonly label: string | number;
  readonly isCurrent: boolean;
  readonly isSelected: boolean;
  readonly isDisabled: boolean;
}

export function buildMonthItems(
  months: readonly CalendarMonthItem[],
  focusedYear: number,
  selectedDate: CalendarDate | null,
): readonly CalendarPeriodItem[] {
  return months.map((item) => ({
    key: item.month,
    label: item.label,
    isCurrent: item.isCurrentMonth,
    isSelected: selectedDate?.year === focusedYear && selectedDate.month === item.month,
    isDisabled: item.isDisabled,
  }));
}

export function buildYearItems(
  years: readonly CalendarYearItem[],
  selectedDate: CalendarDate | null,
): readonly CalendarPeriodItem[] {
  return years.map((item) => ({
    key: item.year,
    label: item.year,
    isCurrent: item.isCurrentYear,
    isSelected: selectedDate?.year === item.year,
    isDisabled: item.isDisabled,
  }));
}
