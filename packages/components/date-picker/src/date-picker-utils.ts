import type { DatePickerMode } from './date-picker.types';
import type { CalendarDate, CalendarView } from '@ideasui/date-core';

import { formatDate } from '@ideasui/date-core';

export const DAY_NUMBERS = Array.from({ length: 31 }, (_, i) => i + 1);

export function getInitialViewForMode(mode: DatePickerMode): CalendarView {
  if (mode === 'month' || mode === 'month-year') {
    return 'month';
  }
  if (mode === 'year') {
    return 'year';
  }

  return 'day';
}

export function getNextViewForMode(view: CalendarView, mode: DatePickerMode): CalendarView {
  if (mode === 'month' || mode === 'day') {
    return view;
  }
  if (mode === 'year') {
    return 'year';
  }
  if (mode === 'day-month') {
    return view === 'day' ? 'month' : 'day';
  }
  if (mode === 'month-year') {
    return view === 'month' ? 'year' : 'month';
  }

  if (view === 'day') {
    return 'month';
  }
  if (view === 'month') {
    return 'year';
  }

  return 'day';
}

export function formatDatePickerValue(
  value: CalendarDate | null,
  locale: string,
  mode: DatePickerMode,
  customOptions?: Intl.DateTimeFormatOptions,
): string | null {
  if (!value) {
    return null;
  }
  if (customOptions) {
    return formatDate(value, locale, customOptions);
  }

  switch (mode) {
    case 'day': {
      return `Day ${value.day}`;
    }
    case 'month': {
      return formatDate(value, locale, { month: 'long' });
    }
    case 'year': {
      return String(value.year);
    }
    case 'day-month': {
      return formatDate(value, locale, { month: 'short', day: 'numeric' });
    }
    case 'month-year': {
      return formatDate(value, locale, { month: 'short', year: 'numeric' });
    }
    default: {
      return formatDate(value, locale);
    }
  }
}

export function getDefaultPlaceholder(mode: DatePickerMode): string {
  switch (mode) {
    case 'day': {
      return 'Select day';
    }
    case 'month': {
      return 'Select month';
    }
    case 'year': {
      return 'Select year';
    }
    case 'day-month': {
      return 'Select month & day';
    }
    case 'month-year': {
      return 'Select month & year';
    }
    default: {
      return 'Select date';
    }
  }
}

function stripYearSuffix(label: string, year: number): string {
  const suffix = String(year);

  if (label.endsWith(suffix)) {
    return label.slice(0, label.length - suffix.length).trim();
  }

  return label;
}

export function formatHeaderLabel(
  view: CalendarView,
  mode: DatePickerMode,
  monthLabel: string,
  focusedDate: CalendarDate,
  yearRange: string,
): string {
  if (mode === 'day') {
    return 'Select day';
  }
  if (mode === 'month') {
    return 'Select month';
  }
  if (mode === 'year' || view === 'year') {
    return yearRange;
  }
  if (mode === 'day-month') {
    return view === 'month' ? 'Select month' : stripYearSuffix(monthLabel, focusedDate.year);
  }
  if (view === 'month') {
    return String(focusedDate.year);
  }

  return monthLabel;
}
