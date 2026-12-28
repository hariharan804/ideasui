import type { TimeInput, TimePreset, TimeValue } from './time-picker.types';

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

export function toTotalSeconds(time: TimeValue): number {
  return time.hour * 3600 + time.minute * 60 + (time.second ?? 0);
}

export function isTimeEqual(
  a: TimeValue | null,
  b: TimeValue | null,
  showSeconds: boolean,
): boolean {
  if (!a || !b) {
    return false;
  }

  if (a.hour !== b.hour || a.minute !== b.minute) {
    return false;
  }

  return showSeconds ? (a.second ?? 0) === (b.second ?? 0) : true;
}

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

export function formatTimeISO(time: TimeValue | null, showSeconds = false): string {
  if (!time) {
    return '';
  }

  const base = `${padTwo(time.hour)}:${padTwo(time.minute)}`;

  return showSeconds ? `${base}:${padTwo(time.second ?? 0)}` : base;
}

export function formatTimeDisplay(
  time: TimeValue | null,
  hourCycle: 12 | 24,
  showSeconds: boolean,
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

export function getDefaultTimePresets(hourCycle: 12 | 24): readonly TimePreset[] {
  const items: TimeValue[] = [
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

export function buildMinuteOptions(step: number): readonly number[] {
  const safeStep = Math.min(30, Math.max(1, Math.floor(step)));
  const options: number[] = [];

  for (let minute = 0; minute < 60; minute += safeStep) {
    options.push(minute);
  }

  return options;
}

export function to24Hour(hour12: number, period: 'AM' | 'PM'): number {
  if (period === 'AM') {
    return hour12 === 12 ? 0 : hour12;
  }

  return hour12 === 12 ? 12 : hour12 + 12;
}
