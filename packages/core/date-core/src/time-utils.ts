/** Immutable 24-hour time value shared across time pickers and analog clocks. */
export interface TimeValue {
  /** Hour in 24-hour range (`0`–`23`). */
  readonly hour: number;
  /** Minute (`0`–`59`). */
  readonly minute: number;
  /** Optional second (`0`–`59`). */
  readonly second?: number;
}

/** Accepted user input for `value`, `defaultValue`, `minTime`, or `maxTime`. */
export type TimeInput = TimeValue | string;

/** Quick preset item rendered by time pickers. */
export interface TimePreset {
  readonly id: string;
  readonly label: string;
  readonly value: TimeValue;
}

/** Pads a non-negative integer to at least two digits (e.g., `9` → `"09"`). */
export function padTwo(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0');
}

function parseDigitsPart(part: string | undefined): number | null {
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

/** Converts a 12-hour value (`1`–`12`) and AM/PM period into 24-hour (`0`–`23`). */
export function to24Hour(hour12: number, period: 'AM' | 'PM'): number {
  if (period === 'AM') {
    return hour12 === 12 ? 0 : hour12;
  }

  return hour12 === 12 ? 12 : hour12 + 12;
}

/** Strictly parses a `TimeValue` or ISO time string (`"HH:mm"` / `"HH:mm:ss"`). */
export function parseTimeInput(input?: TimeInput | null): TimeValue | null {
  if (!input) {
    return null;
  }

  if (typeof input === 'string') {
    const parts = input.trim().split(':');

    if (parts.length < 2 || parts.length > 3) {
      return null;
    }

    const hour = parseDigitsPart(parts[0]);
    const minute = parseDigitsPart(parts[1]);
    const second = parts.length === 2 ? 0 : parseDigitsPart(parts[2]);

    if (
      hour === null ||
      minute === null ||
      second === null ||
      hour > 23 ||
      minute > 59 ||
      second > 59
    ) {
      return null;
    }

    return { hour, minute, second };
  }

  if (!Number.isFinite(input.hour) || !Number.isFinite(input.minute)) {
    return null;
  }

  const rawSecond = input.second ?? 0;

  if (!Number.isFinite(rawSecond)) {
    return null;
  }

  return {
    hour: Math.min(23, Math.max(0, Math.floor(input.hour))),
    minute: Math.min(59, Math.max(0, Math.floor(input.minute))),
    second: Math.min(59, Math.max(0, Math.floor(rawSecond))),
  };
}

function parseCompactTimeDigits(raw: string): TimeValue | null {
  if (raw.length === 1 || raw.length === 2) {
    const hour = parseDigitsPart(raw);

    return hour !== null && hour <= 23 ? { hour, minute: 0, second: 0 } : null;
  }

  if (raw.length === 3 || raw.length === 4) {
    const splitAt = raw.length - 2;
    const hour = parseDigitsPart(raw.slice(0, splitAt));
    const minute = parseDigitsPart(raw.slice(splitAt));

    if (hour !== null && minute !== null && hour <= 23 && minute <= 59) {
      return { hour, minute, second: 0 };
    }
  }

  return null;
}

/**
 * Parses typed/pasted time strings flexibly (`"09:30"`, `"9:30 PM"`, `"14:15:30"`, `"0930"`, `"9am"`).
 * Returns `null` when invalid.
 */
export function parseFlexibleTimeInput(input?: string | null): TimeValue | null {
  if (!input) {
    return null;
  }

  const trimmed = input.trim().toUpperCase();

  if (!trimmed) {
    return null;
  }

  let period: 'AM' | 'PM' | null = null;
  let body = trimmed;

  if (trimmed.endsWith('AM')) {
    period = 'AM';
    body = trimmed.slice(0, -2).trim();
  } else if (trimmed.endsWith('PM')) {
    period = 'PM';
    body = trimmed.slice(0, -2).trim();
  }

  let parsed = body.includes(':') ? parseTimeInput(body) : parseCompactTimeDigits(body);

  if (!parsed) {
    return null;
  }

  if (period) {
    if (parsed.hour < 1 || parsed.hour > 12) {
      return null;
    }
    parsed = { ...parsed, hour: to24Hour(parsed.hour, period) };
  }

  return parsed;
}

/** Returns total seconds from midnight (`0`–`86399`). */
export function toTotalSeconds(time: TimeValue): number {
  return time.hour * 3600 + time.minute * 60 + (time.second ?? 0);
}

/** Returns total minutes from midnight (`0`–`1439`). */
export function toTotalMinutes(time: TimeValue): number {
  return time.hour * 60 + time.minute;
}

/** Compares two nullable time values for equality. */
export function isTimeEqual(
  a: TimeValue | null,
  b: TimeValue | null,
  showSeconds = false,
): boolean {
  if (!a || !b) {
    return false;
  }
  if (a.hour !== b.hour || a.minute !== b.minute) {
    return false;
  }

  return showSeconds ? (a.second ?? 0) === (b.second ?? 0) : true;
}

/** Returns true when `candidate` falls outside `[minTime, maxTime]`. */
export function isTimeDisabled(
  candidate: TimeValue,
  minTime: TimeValue | null,
  maxTime: TimeValue | null,
): boolean {
  const total = toTotalSeconds(candidate);

  if (minTime && total < toTotalSeconds(minTime)) {
    return true;
  }
  if (maxTime && total > toTotalSeconds(maxTime)) {
    return true;
  }

  return false;
}

/** Formats a `TimeValue` to ISO `"HH:mm"` (or `"HH:mm:ss"` when `showSeconds` is true). */
export function formatTimeISO(time: TimeValue | null, showSeconds = false): string {
  if (!time) {
    return '';
  }
  const base = `${padTwo(time.hour)}:${padTwo(time.minute)}`;

  return showSeconds ? `${base}:${padTwo(time.second ?? 0)}` : base;
}

/** Formats a `TimeValue` for display in 12-hour or 24-hour clock format. */
export function formatTimeDisplay(
  time: TimeValue | null,
  hourCycle: 12 | 24 = 12,
  showSeconds = false,
): string | null {
  if (!time) {
    return null;
  }
  const secs = showSeconds ? `:${padTwo(time.second ?? 0)}` : '';

  if (hourCycle === 24) {
    return `${padTwo(time.hour)}:${padTwo(time.minute)}${secs}`;
  }

  const period = time.hour >= 12 ? 'PM' : 'AM';
  const hour12 = time.hour % 12 === 0 ? 12 : time.hour % 12;

  return `${padTwo(hour12)}:${padTwo(time.minute)}${secs} ${period}`;
}

/** Generates minute options spaced by `step` (`1`–`30`). */
export function buildMinuteOptions(step: number): readonly number[] {
  const safeStep = Math.min(30, Math.max(1, Math.floor(step)));
  const options: number[] = [];

  for (let minute = 0; minute < 60; minute += safeStep) {
    options.push(minute);
  }

  return options;
}

/** Returns default quick-select time presets localized for 12h or 24h display. */
export function getDefaultTimePresets(hourCycle: 12 | 24): readonly TimePreset[] {
  const items: readonly TimeValue[] = [
    { hour: 9, minute: 0, second: 0 },
    { hour: 12, minute: 0, second: 0 },
    { hour: 14, minute: 30, second: 0 },
    { hour: 17, minute: 30, second: 0 },
  ];

  return items.map((value) => ({
    id: formatTimeISO(value),
    label: formatTimeDisplay(value, hourCycle, false) ?? formatTimeISO(value),
    value,
  }));
}
