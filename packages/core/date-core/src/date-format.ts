import type { DateRange, FirstDayOfWeek } from './date-core.types';
import type { DateValue } from '@internationalized/date';

import {
  CalendarDate,
  DateFormatter,
  getLocalTimeZone,
  startOfWeek,
  today,
} from '@internationalized/date';

const MAX_FORMATTER_CACHE_SIZE = 64;
const MAX_LABELS_CACHE_SIZE = 32;
const DEFAULT_DATE_FORMAT_OPTIONS: Intl.DateTimeFormatOptions = {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
};
const FORMATTER_CACHE = new Map<string, DateFormatter>();
const WEEKDAY_CACHE = new Map<string, readonly string[]>();
const MONTH_CACHE = new Map<string, readonly string[]>();

function getLRU<K, V>(cache: Map<K, V>, key: K): V | undefined {
  const value = cache.get(key);

  if (value !== undefined) {
    // Refresh recency order for true LRU eviction.
    cache.delete(key);
    cache.set(key, value);
  }

  return value;
}

function setLRU<K, V>(cache: Map<K, V>, key: K, value: V, maxSize: number): void {
  if (cache.size >= maxSize) {
    const oldestKey = cache.keys().next().value;

    if (oldestKey !== undefined) {
      cache.delete(oldestKey);
    }
  }

  cache.set(key, value);
}

function compareKeys(a: string, b: string): number {
  if (a < b) {
    return -1;
  }

  return a > b ? 1 : 0;
}

function buildOptionsKey(options: Readonly<Intl.DateTimeFormatOptions>): string {
  const entries = Object.entries(options)
    .filter(([, value]) => value !== undefined)
    .sort(([a], [b]) => compareKeys(a, b));

  return entries.map(([k, v]) => `${k}:${String(v)}`).join(',');
}

function getCachedFormatter(
  locale: string,
  options: Readonly<Intl.DateTimeFormatOptions>,
): DateFormatter {
  const key = `${locale}|${buildOptionsKey(options)}`;
  const cached = getLRU(FORMATTER_CACHE, key);

  if (cached) {
    return cached;
  }

  const formatter = new DateFormatter(locale, options as Intl.DateTimeFormatOptions);

  setLRU(FORMATTER_CACHE, key, formatter, MAX_FORMATTER_CACHE_SIZE);

  return formatter;
}

/**
 * Formats a `DateValue` using a bounded LRU Hermes/mobile-friendly cached `DateFormatter`.
 */
export function formatDate(
  value: DateValue,
  locale = 'en-US',
  options: Intl.DateTimeFormatOptions = DEFAULT_DATE_FORMAT_OPTIONS,
  timeZone: string = getLocalTimeZone(),
): string {
  return getCachedFormatter(locale, options).format(value.toDate(timeZone));
}

/**
 * Formats a `CalendarDate` month/year header (e.g., `"December 2026"`).
 */
export function formatMonthYear(
  value: DateValue,
  locale = 'en-US',
  monthStyle: 'long' | 'short' = 'long',
): string {
  return formatDate(value, locale, { month: monthStyle, year: 'numeric' });
}

/**
 * Formats an inclusive date range (e.g., `"Dec 12 – Dec 18, 2026"` or single date if equal).
 */
export function formatRange(
  range: DateRange,
  locale = 'en-US',
  options: Intl.DateTimeFormatOptions = DEFAULT_DATE_FORMAT_OPTIONS,
  timeZone: string = getLocalTimeZone(),
): string {
  const formatter = getCachedFormatter(locale, options);
  const startJs = range.start.toDate(timeZone);
  const endJs = range.end.toDate(timeZone);

  if (range.start.compare(range.end) === 0) {
    return formatter.format(startJs);
  }

  return formatter.formatRange(startJs, endJs);
}

/**
 * Returns localized weekday names ordered by `firstDayOfWeek` (LRU-cached & frozen).
 */
export function getWeekdayNames(
  locale = 'en-US',
  weekdayStyle: 'narrow' | 'short' | 'long' = 'short',
  firstDayOfWeek?: FirstDayOfWeek,
): readonly string[] {
  const key = `${locale}|${weekdayStyle}|${firstDayOfWeek ?? 'auto'}`;
  const cached = getLRU(WEEKDAY_CACHE, key);

  if (cached) {
    return cached;
  }

  const timeZone = getLocalTimeZone();
  const base = startOfWeek(today(timeZone), locale, firstDayOfWeek);
  const formatter = getCachedFormatter(locale, { weekday: weekdayStyle });
  const names: string[] = [];

  for (let offset = 0; offset < 7; offset += 1) {
    names.push(formatter.format(base.add({ days: offset }).toDate(timeZone)));
  }

  const frozen = Object.freeze(names);

  setLRU(WEEKDAY_CACHE, key, frozen, MAX_LABELS_CACHE_SIZE);

  return frozen;
}

/**
 * Returns localized month names (`1`–`12`, LRU-cached & frozen).
 */
export function getMonthNames(
  locale = 'en-US',
  monthStyle: 'narrow' | 'short' | 'long' = 'short',
): readonly string[] {
  const key = `${locale}|${monthStyle}`;
  const cached = getLRU(MONTH_CACHE, key);

  if (cached) {
    return cached;
  }

  const timeZone = getLocalTimeZone();
  const formatter = getCachedFormatter(locale, { month: monthStyle });
  const names: string[] = [];

  for (let month = 1; month <= 12; month += 1) {
    names.push(formatter.format(new CalendarDate(2026, month, 1).toDate(timeZone)));
  }

  const frozen = Object.freeze(names);

  setLRU(MONTH_CACHE, key, frozen, MAX_LABELS_CACHE_SIZE);

  return frozen;
}

const pad2 = (n: number): string => String(n).padStart(2, '0');

/** Common date string patterns for formatting & parsing. */
export type DatePattern =
  | 'YYYY-MM-DD'
  | 'DD-MM-YYYY'
  | 'DD/MM/YYYY'
  | 'MM-DD-YYYY'
  | 'MM/DD/YYYY'
  | 'DD MMM YYYY'
  | 'MMM DD, YYYY';

/**
 * Formats a `DateValue` into an easy-to-read string pattern (e.g., `"10-11-2026"` or `"10 Nov 2026"`).
 */
export function formatDateValue(
  value: DateValue | null | undefined,
  pattern: DatePattern = 'DD-MM-YYYY',
  locale = 'en-US',
): string {
  if (!value) {
    return '';
  }

  const day = pad2(value.day);
  const month = pad2(value.month);
  const year = String(value.year);
  const shortMonths = getMonthNames(locale, 'short');
  const monthShort = shortMonths[value.month - 1] ?? month;

  switch (pattern) {
    case 'YYYY-MM-DD': {
      return `${year}-${month}-${day}`;
    }
    case 'DD-MM-YYYY': {
      return `${day}-${month}-${year}`;
    }
    case 'DD/MM/YYYY': {
      return `${day}/${month}/${year}`;
    }
    case 'MM-DD-YYYY': {
      return `${month}-${day}-${year}`;
    }
    case 'MM/DD/YYYY': {
      return `${month}/${day}/${year}`;
    }
    case 'DD MMM YYYY': {
      return `${day} ${monthShort} ${year}`;
    }
    case 'MMM DD, YYYY': {
      return `${monthShort} ${day}, ${year}`;
    }
    default: {
      return `${day}-${month}-${year}`;
    }
  }
}

function parsePositiveInt(part: string | undefined): number | null {
  if (!part) {
    return null;
  }

  let value = 0;

  for (let i = 0; i < part.length; i += 1) {
    const code = part.codePointAt(i);

    if (code === undefined || code < 48 || code > 57) {
      return null;
    }
    value = value * 10 + (code - 48);
  }

  return value;
}

/**
 * Parses a common date string (e.g., `"10-11-2026"` with `'DD-MM-YYYY'`) into an immutable `CalendarDate`.
 * Returns `null` for invalid inputs instead of throwing.
 */
export function parseDateValue(
  input: string | null | undefined,
  pattern: 'YYYY-MM-DD' | 'DD-MM-YYYY' | 'DD/MM/YYYY' | 'MM-DD-YYYY' | 'MM/DD/YYYY' = 'DD-MM-YYYY',
): CalendarDate | null {
  if (!input || typeof input !== 'string') {
    return null;
  }

  const separator = pattern.includes('/') ? '/' : '-';
  const parts = input.trim().split(separator);

  if (parts.length !== 3) {
    return null;
  }

  const n0 = parsePositiveInt(parts[0]);
  const n1 = parsePositiveInt(parts[1]);
  const n2 = parsePositiveInt(parts[2]);

  if (n0 === null || n1 === null || n2 === null) {
    return null;
  }

  let year = n2;
  let month = n1;
  let day = n0;

  if (pattern === 'YYYY-MM-DD') {
    year = n0;
    month = n1;
    day = n2;
  } else if (pattern === 'MM-DD-YYYY' || pattern === 'MM/DD/YYYY') {
    month = n0;
    day = n1;
    year = n2;
  }

  try {
    const candidate = new CalendarDate(year, month, day);

    // Guard against CalendarDate overflow differences.
    return candidate.year === year && candidate.month === month && candidate.day === day
      ? candidate
      : null;
  } catch {
    return null;
  }
}
