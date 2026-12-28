import type { DateInput } from './date-core.types';
import type { DateValue } from '@internationalized/date';

import { CalendarDate, getLocalTimeZone, parseDate, toCalendarDate } from '@internationalized/date';

/**
 * Safely parses an ISO `YYYY-MM-DD` date string (or timestamp prefix) into an immutable `CalendarDate`.
 * Returns `null` for empty or invalid inputs instead of throwing.
 */
export function fromISODate(iso: string | null | undefined): CalendarDate | null {
  if (!iso || typeof iso !== 'string') {
    return null;
  }

  const trimmed = iso.trim();
  const datePart = trimmed.length >= 10 ? trimmed.slice(0, 10) : trimmed;

  try {
    return parseDate(datePart);
  } catch {
    return null;
  }
}

/**
 * Serializes any `DateValue` into a canonical ISO `YYYY-MM-DD` string.
 */
export function toISODate(value: DateValue | null | undefined): string | null {
  if (!value) {
    return null;
  }

  return toCalendarDate(value).toString();
}

/**
 * Converts a native JS `Date` to an immutable `CalendarDate` using local year/month/day
 * (avoids UTC off-by-one shifts).
 */
export function fromJSDate(date: Date | null | undefined): CalendarDate | null {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    return null;
  }

  return new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate());
}

/**
 * Converts any `DateValue` to a native JS `Date` (at start of day in the specified timezone).
 */
export function toJSDate(
  value: DateValue | null | undefined,
  timeZone: string = getLocalTimeZone(),
): Date | null {
  if (!value) {
    return null;
  }

  return value.toDate(timeZone);
}

/**
 * Normalizes any supported input (`DateValue`, JS `Date`, or ISO string) into a `CalendarDate`.
 */
export function coerceToCalendarDate(input?: DateInput | null): CalendarDate | null {
  if (!input) {
    return null;
  }

  if (typeof input === 'string') {
    return fromISODate(input);
  }

  if (input instanceof Date) {
    return fromJSDate(input);
  }

  return toCalendarDate(input);
}

/**
 * Converts a `DateInput` (and optional local time `{ hour, minute, second }` from `TimePicker`)
 * into a canonical UTC ISO-8601 timestamp string (`YYYY-MM-DDTHH:mm:ss.sssZ`) ready for DB/API storage.
 * Returns `null` for empty or invalid inputs instead of throwing.
 */
export function toUTCISOString(
  input: DateInput | null | undefined,
  time?: Readonly<{
    readonly hour: number;
    readonly minute: number;
    readonly second?: number;
  }> | null,
): string | null {
  if (!input) {
    return null;
  }

  if (typeof input === 'string' && !time && input.includes('T')) {
    const parsed = new Date(input.trim());

    return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString();
  }

  if (input instanceof Date && !time) {
    return Number.isNaN(input.getTime()) ? null : input.toISOString();
  }

  const calDate = coerceToCalendarDate(input);

  if (!calDate) {
    return null;
  }

  const jsDate = new Date(
    calDate.year,
    calDate.month - 1,
    calDate.day,
    time?.hour ?? 0,
    time?.minute ?? 0,
    time?.second ?? 0,
    0,
  );

  return Number.isNaN(jsDate.getTime()) ? null : jsDate.toISOString();
}

/**
 * Type guard verifying whether an unknown value is a valid `@internationalized/date` `DateValue`.
 */
export function isValidDateValue(value: unknown): value is DateValue {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.year === 'number' &&
    typeof candidate.month === 'number' &&
    typeof candidate.day === 'number' &&
    typeof candidate.toDate === 'function'
  );
}
