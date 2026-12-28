import { describe, expect, it } from 'vitest';

import {
  CalendarDate,
  formatTimeDisplay,
  formatTimeISO,
  getNextCalendarGridDate,
  isTimeDisabled,
  parseFlexibleDateInput,
  parseFlexibleRangeInput,
  parseFlexibleTimeInput,
  parseTimeInput,
  to24Hour,
} from '../src';

describe('date-core shared time & keyboard helpers', () => {
  it('parses and formats time values consistently', () => {
    const parsed = parseTimeInput('14:30:15');

    expect(parsed).toEqual({ hour: 14, minute: 30, second: 15 });
    expect(formatTimeISO(parsed)).toBe('14:30');
    expect(formatTimeISO(parsed, true)).toBe('14:30:15');
    expect(formatTimeDisplay(parsed, 12)).toBe('02:30 PM');
    expect(formatTimeDisplay(parsed, 24)).toBe('14:30');
    expect(to24Hour(12, 'AM')).toBe(0);
    expect(to24Hour(12, 'PM')).toBe(12);
    expect(isTimeDisabled({ hour: 8, minute: 0 }, { hour: 9, minute: 0 }, null)).toBe(true);
  });

  it('parses flexible typed time strings', () => {
    expect(parseFlexibleTimeInput('9:30 PM')).toEqual({ hour: 21, minute: 30, second: 0 });
    expect(parseFlexibleTimeInput('0930')).toEqual({ hour: 9, minute: 30, second: 0 });
    expect(parseFlexibleTimeInput('9am')).toEqual({ hour: 9, minute: 0, second: 0 });
    expect(parseFlexibleTimeInput('25:00')).toBeNull();
  });

  it('parses flexible typed date and range strings', () => {
    expect(parseFlexibleDateInput('2026-12-28')).toEqual(new CalendarDate(2026, 12, 28));
    expect(parseFlexibleDateInput('12/28/2026')).toEqual(new CalendarDate(2026, 12, 28));
    expect(parseFlexibleDateInput('28/12/2026')).toEqual(new CalendarDate(2026, 12, 28));
    expect(parseFlexibleRangeInput('2026-12-18 - 2026-12-10')).toEqual({
      start: new CalendarDate(2026, 12, 10),
      end: new CalendarDate(2026, 12, 18),
    });
  });

  it('computes RTL-aware grid navigation dates', () => {
    const base = new CalendarDate(2026, 12, 31);

    expect(getNextCalendarGridDate('ArrowRight', base)).toEqual(new CalendarDate(2027, 1, 1));
    expect(getNextCalendarGridDate('ArrowRight', base, { isRtl: true })).toEqual(
      new CalendarDate(2026, 12, 30),
    );
    expect(getNextCalendarGridDate('ArrowDown', base)).toEqual(new CalendarDate(2027, 1, 7));
    expect(getNextCalendarGridDate('PageUp', base, { shiftKey: true })).toEqual(
      new CalendarDate(2025, 12, 31),
    );
  });
});
