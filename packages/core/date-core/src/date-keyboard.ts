import type { DateRange, FirstDayOfWeek } from './date-core.types';
import type { CalendarDate } from '@internationalized/date';

import { endOfWeek, startOfWeek } from '@internationalized/date';

import { parseDateValue } from './date-format';
import { normalizeRange } from './date-range';

export interface CalendarGridKeyOptions {
  readonly shiftKey?: boolean;
  readonly isRtl?: boolean;
  readonly locale?: string;
  readonly firstDayOfWeek?: FirstDayOfWeek;
}

/**
 * Computes the next focused `CalendarDate` for WCAG ARIA grid keyboard navigation.
 * Supports ArrowLeft/Right (RTL-aware), ArrowUp/Down (±7 days), Home/End (week bounds),
 * and PageUp/PageDown (±1 month, or ±1 year with Shift).
 * Returns `null` if `key` is not a navigation key.
 */
export function getNextCalendarGridDate(
  key: string,
  current: CalendarDate,
  options: Readonly<CalendarGridKeyOptions> = {},
): CalendarDate | null {
  const { shiftKey = false, isRtl = false, locale = 'en-US', firstDayOfWeek } = options;

  switch (key) {
    case 'ArrowLeft': {
      return current.add({ days: isRtl ? 1 : -1 });
    }
    case 'ArrowRight': {
      return current.add({ days: isRtl ? -1 : 1 });
    }
    case 'ArrowUp': {
      return current.subtract({ days: 7 });
    }
    case 'ArrowDown': {
      return current.add({ days: 7 });
    }
    case 'Home': {
      return startOfWeek(current, locale, firstDayOfWeek);
    }
    case 'End': {
      return endOfWeek(current, locale, firstDayOfWeek);
    }
    case 'PageUp': {
      return shiftKey ? current.subtract({ years: 1 }) : current.subtract({ months: 1 });
    }
    case 'PageDown': {
      return shiftKey ? current.add({ years: 1 }) : current.add({ months: 1 });
    }
    default: {
      return null;
    }
  }
}

/**
 * Parses typed/pasted date strings (`"2026-12-28"`, `"12/28/2026"`, `"28/12/2026"`,
 * `"28-12-2026"`, `"Dec 28, 2026"`) into an immutable `CalendarDate`.
 * Falls back to `Date.parse` only for named-month strings.
 */
export function parseFlexibleDateInput(input?: string | null): CalendarDate | null {
  if (!input) {
    return null;
  }

  const trimmed = input.trim();

  if (!trimmed) {
    return null;
  }

  const candidates = [
    parseDateValue(trimmed, 'YYYY-MM-DD'),
    parseDateValue(trimmed, 'MM/DD/YYYY'),
    parseDateValue(trimmed, 'DD/MM/YYYY'),
    parseDateValue(trimmed, 'MM-DD-YYYY'),
    parseDateValue(trimmed, 'DD-MM-YYYY'),
  ];

  for (const match of candidates) {
    if (match) {
      return match;
    }
  }

  const timestamp = Date.parse(trimmed);

  if (Number.isNaN(timestamp)) {
    return null;
  }

  const jsDate = new Date(timestamp);

  return parseDateValue(
    `${jsDate.getFullYear()}-${String(jsDate.getMonth() + 1).padStart(2, '0')}-${String(jsDate.getDate()).padStart(2, '0')}`,
    'YYYY-MM-DD',
  );
}

const RANGE_SEPARATORS = ['–', '—', '→', '->', ' to ', ' TO ', ' - '] as const;

function splitRangeText(raw: string): readonly string[] | null {
  for (const sep of RANGE_SEPARATORS) {
    const idx = raw.indexOf(sep);

    if (idx > 0) {
      const left = raw.slice(0, idx).trim();
      const right = raw.slice(idx + sep.length).trim();

      if (left && right) {
        return [left, right];
      }
    }
  }

  return null;
}

/**
 * Splits a typed/pasted range string on `–`, `—`, ` to `, or ` - ` and returns a normalized `DateRange`.
 */
export function parseFlexibleRangeInput(input?: string | null): DateRange | null {
  if (!input) {
    return null;
  }

  const parts = splitRangeText(input.trim());

  if (!parts) {
    return null;
  }

  const start = parseFlexibleDateInput(parts[0]);
  const end = parseFlexibleDateInput(parts[1]);

  if (!start || !end) {
    return null;
  }

  return normalizeRange(start, end);
}
