import type { TimeClockInput, TimeClockValue } from './time-clock.types';

import {
  formatTimeDisplay,
  formatTimeISO,
  isTimeDisabled,
  padTwo,
  parseTimeInput,
  to24Hour,
} from '@ideasui/date-core';

export const DIAL_CENTER = 50;
export const OUTER_RADIUS = 38;
export const INNER_RADIUS = 24;
export const INNER_OUTER_SPLIT_RATIO = 0.64;

export interface DialStop {
  readonly value: number;
  readonly label: string;
  readonly x: number;
  readonly y: number;
  readonly isInner: boolean;
}

function createRing(
  values: readonly number[],
  radius: number,
  isInner: boolean,
  format: (value: number) => string,
): readonly DialStop[] {
  return values.map((value, idx) => {
    const angleRad = ((idx * 30 - 90) * Math.PI) / 180;

    return {
      value,
      label: format(value),
      x: DIAL_CENTER + radius * Math.cos(angleRad),
      y: DIAL_CENTER + radius * Math.sin(angleRad),
      isInner,
    };
  });
}

/** Precomputed static dial coordinates (never calls Math.sin/cos during drag frames). */
export const HOUR_12_STOPS: readonly DialStop[] = createRing(
  [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  OUTER_RADIUS,
  false,
  String,
);

export const HOUR_24_STOPS: readonly DialStop[] = [
  ...createRing([12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23], OUTER_RADIUS, false, padTwo),
  ...createRing([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], INNER_RADIUS, true, padTwo),
];

export const MINUTE_STOPS: readonly DialStop[] = createRing(
  [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55],
  OUTER_RADIUS,
  false,
  padTwo,
);

export function parseClockTime(input?: TimeClockInput | null): TimeClockValue | null {
  return parseTimeInput(input);
}

export function formatClockTime(time: TimeClockValue, hourCycle: 12 | 24): string {
  return formatTimeDisplay(time, hourCycle, false) ?? '';
}

export function formatClockISO(time: TimeClockValue): string {
  return formatTimeISO(time, false);
}

export function isClockTimeDisabled(
  candidate: TimeClockValue,
  minTime: TimeClockValue | null,
  maxTime: TimeClockValue | null,
): boolean {
  return isTimeDisabled(candidate, minTime, maxTime);
}

export function isHourStopDisabled(
  hour24: number,
  minTime: TimeClockValue | null,
  maxTime: TimeClockValue | null,
): boolean {
  if (minTime && hour24 < minTime.hour) {
    return true;
  }
  if (maxTime && hour24 > maxTime.hour) {
    return true;
  }

  return false;
}

export function getHandCoordinates(
  value: TimeClockValue,
  view: 'hour' | 'minute',
  hourCycle: 12 | 24,
): { readonly x: number; readonly y: number; readonly showCenterDot: boolean } {
  const isInner = view === 'hour' && hourCycle === 24 && value.hour < 12;
  const radius = isInner ? INNER_RADIUS : OUTER_RADIUS;
  const angleDeg = view === 'hour' ? (value.hour % 12) * 30 - 90 : value.minute * 6 - 90;
  const angleRad = (angleDeg * Math.PI) / 180;

  return {
    x: DIAL_CENTER + radius * Math.cos(angleRad),
    y: DIAL_CENTER + radius * Math.sin(angleRad),
    showCenterDot: view === 'minute' && value.minute % 5 !== 0,
  };
}

export interface PointerAngleInput {
  readonly dx: number;
  readonly dy: number;
  readonly radius: number;
  readonly view: 'hour' | 'minute';
  readonly hourCycle: 12 | 24;
  readonly minuteStep: number;
  readonly period: 'AM' | 'PM';
}

export function getValueFromPointer(input: Readonly<PointerAngleInput>): number {
  const { dx, dy, radius, view, hourCycle, minuteStep, period } = input;
  const rawDeg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
  const normalizedDeg = (rawDeg + 360) % 360;

  if (view === 'hour') {
    const slot = Math.round(normalizedDeg / 30) % 12;

    if (hourCycle === 24) {
      const dist = Math.hypot(dx, dy);

      return dist < radius * INNER_OUTER_SPLIT_RATIO ? slot : slot + 12;
    }
    const hour12 = slot === 0 ? 12 : slot;

    return to24Hour(hour12, period);
  }

  const safeStep = Math.min(30, Math.max(1, Math.floor(minuteStep)));
  const rawMinute = normalizedDeg / 6;

  return (Math.round(rawMinute / safeStep) * safeStep) % 60;
}

export { toTotalMinutes, padTwo, to24Hour } from '@ideasui/date-core';
