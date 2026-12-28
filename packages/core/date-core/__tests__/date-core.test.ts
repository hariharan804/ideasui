import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import {
  CalendarDate,
  buildDecadeGrid,
  buildMonthMatrix,
  buildWeekDays,
  buildYearGrid,
  clampDate,
  coerceToCalendarDate,
  formatDate,
  formatDateValue,
  formatMonthYear,
  formatRange,
  fromISODate,
  fromJSDate,
  getDefaultPresets,
  getDefaultRangePresets,
  getMonthNames,
  getWeekdayNames,
  isDateDisabled,
  isDateInRange,
  isRangeEnd,
  isRangeStart,
  isValidDateValue,
  normalizeRange,
  parseDateValue,
  toISODate,
  toJSDate,
  toUTCISOString,
  useCalendarNavigation,
  useDateSelection,
  useRangeSelection,
} from '../src';

describe('date-adapters', () => {
  it('parses and serializes ISO dates safely', () => {
    const parsed = fromISODate('2026-12-28');

    expect(parsed?.year).toBe(2026);
    expect(parsed?.month).toBe(12);
    expect(parsed?.day).toBe(28);
    expect(toISODate(parsed)).toBe('2026-12-28');
    expect(fromISODate('2026-12-28T10:30:00Z')?.toString()).toBe('2026-12-28');
    expect(fromISODate('not-a-date')).toBeNull();
    expect(fromISODate('')).toBeNull();
    expect(toISODate(null)).toBeNull();
  });

  it('converts native JS Date without UTC day drift', () => {
    const jsDate = new Date(2026, 11, 28);
    const cal = fromJSDate(jsDate);

    expect(cal?.toString()).toBe('2026-12-28');
    expect(toJSDate(cal)?.getFullYear()).toBe(2026);
    expect(toJSDate(cal)?.getMonth()).toBe(11);
    expect(toJSDate(cal)?.getDate()).toBe(28);
    expect(fromJSDate(new Date('invalid'))).toBeNull();
  });

  it('coerces DateInput union and validates DateValue', () => {
    expect(coerceToCalendarDate('2026-05-10')?.toString()).toBe('2026-05-10');
    expect(coerceToCalendarDate(new Date(2026, 4, 10))?.toString()).toBe('2026-05-10');
    expect(coerceToCalendarDate(new CalendarDate(2026, 5, 10))?.toString()).toBe('2026-05-10');
    expect(coerceToCalendarDate()).toBeNull();
    expect(isValidDateValue(new CalendarDate(2026, 5, 10))).toBe(true);
    expect(isValidDateValue({ year: 2026 })).toBe(false);
    expect(isValidDateValue(null)).toBe(false);
  });

  it('converts dates, times, and timestamps to canonical UTC ISO strings', () => {
    const cal = new CalendarDate(2026, 12, 28);
    const expectedLocal = new Date(2026, 11, 28, 15, 48, 0, 0).toISOString();

    expect(toUTCISOString(cal, { hour: 15, minute: 48, second: 0 })).toBe(expectedLocal);
    expect(toUTCISOString('2026-12-28T15:48:00Z')).toBe('2026-12-28T15:48:00.000Z');
    expect(toUTCISOString(new Date('2026-12-28T15:48:00Z'))).toBe('2026-12-28T15:48:00.000Z');
    expect(toUTCISOString('invalid-date')).toBeNull();
    expect(toUTCISOString(null)).toBeNull();
  });
});

describe('date-format', () => {
  it('formats dates, month headers, and ranges with cached formatters', () => {
    const start = new CalendarDate(2026, 12, 10);
    const end = new CalendarDate(2026, 12, 18);

    expect(formatDate(start, 'en-US')).toContain('2026');
    expect(formatMonthYear(start, 'en-US')).toBe('December 2026');
    expect(formatRange({ start, end }, 'en-US')).toContain('10');
    expect(formatRange({ start, end: start }, 'en-US')).toBe(formatDate(start, 'en-US'));
  });

  it('returns cached localized weekday and month arrays', () => {
    const weekdaysA = getWeekdayNames('en-US', 'short', 'mon');
    const weekdaysB = getWeekdayNames('en-US', 'short', 'mon');
    const monthsA = getMonthNames('en-US', 'short');
    const monthsB = getMonthNames('en-US', 'short');

    expect(weekdaysA).toHaveLength(7);
    expect(weekdaysA[0]).toBe('Mon');
    expect(weekdaysA).toBe(weekdaysB);
    expect(monthsA).toHaveLength(12);
    expect(monthsA[0]).toBe('Jan');
    expect(monthsA).toBe(monthsB);
  });

  it('formats and parses common patterns like DD-MM-YYYY', () => {
    const cal = parseDateValue('10-11-2026', 'DD-MM-YYYY');

    expect(cal?.toString()).toBe('2026-11-10');
    expect(formatDateValue(cal, 'DD-MM-YYYY')).toBe('10-11-2026');
    expect(formatDateValue(cal, 'DD/MM/YYYY')).toBe('10/11/2026');
    expect(formatDateValue(cal, 'MM/DD/YYYY')).toBe('11/10/2026');
    expect(formatDateValue(cal, 'DD MMM YYYY')).toBe('10 Nov 2026');
    expect(formatDateValue(cal, 'MMM DD, YYYY')).toBe('Nov 10, 2026');
    expect(parseDateValue('31-02-2026', 'DD-MM-YYYY')).toBeNull();
    expect(parseDateValue('not-a-date', 'DD-MM-YYYY')).toBeNull();
    expect(formatDateValue(null, 'DD-MM-YYYY')).toBe('');
  });
});

describe('date-calendar', () => {
  it('builds a fixed 6x7 month matrix and 7-day week slice', () => {
    const ref = new CalendarDate(2026, 12, 28);
    const weeks = buildMonthMatrix(ref, {
      locale: 'en-US',
      firstDayOfWeek: 'sun',
      todayDate: ref,
    });

    expect(weeks).toHaveLength(6);
    expect(weeks.every((row) => row.length === 7)).toBe(true);
    const flat = weeks.flat();
    const todayCell = flat.find((cell) => cell.key === '2026-12-28');

    expect(todayCell?.isToday).toBe(true);
    expect(todayCell?.isCurrentMonth).toBe(true);

    const weekDays = buildWeekDays(ref, { locale: 'en-US', firstDayOfWeek: 'mon' });

    expect(weekDays).toHaveLength(7);
    expect(weekDays.some((d) => d.key === '2026-12-28')).toBe(true);
  });

  it('evaluates disabled constraints, clamping, year grid, and decade grid', () => {
    const min = new CalendarDate(2026, 12, 5);
    const max = new CalendarDate(2026, 12, 20);
    const blocked = { start: new CalendarDate(2026, 12, 10), end: new CalendarDate(2026, 12, 12) };

    expect(isDateDisabled(new CalendarDate(2026, 12, 4), { minValue: min })).toBe(true);
    expect(isDateDisabled(new CalendarDate(2026, 12, 21), { maxValue: max })).toBe(true);
    expect(isDateDisabled(new CalendarDate(2026, 12, 11), { unavailableRanges: [blocked] })).toBe(
      true,
    );
    expect(
      isDateDisabled(new CalendarDate(2026, 12, 15), {
        isDateUnavailable: (d) => d.day === 15,
      }),
    ).toBe(true);

    expect(clampDate(new CalendarDate(2026, 12, 1), min, max).toString()).toBe('2026-12-05');
    expect(clampDate(new CalendarDate(2026, 12, 31), min, max).toString()).toBe('2026-12-20');

    const months = buildYearGrid(2026, { minValue: min, maxValue: max, todayDate: min });

    expect(months).toHaveLength(12);
    expect(months[0]?.isDisabled).toBe(true);
    expect(months[11]?.isDisabled).toBe(false);
    expect(months[11]?.isCurrentMonth).toBe(true);

    const years = buildDecadeGrid(2026, { minValue: min, maxValue: max, todayDate: min });

    expect(years).toHaveLength(12);
    expect(years[0]?.isOutsideDecade).toBe(true);
    expect(years[11]?.isOutsideDecade).toBe(true);
    expect(years.find((y) => y.year === 2026)?.isCurrentYear).toBe(true);
  });
});

describe('date-range', () => {
  it('normalizes reversed ranges and evaluates membership helpers', () => {
    const a = new CalendarDate(2026, 12, 20);
    const b = new CalendarDate(2026, 12, 10);
    const normalized = normalizeRange(a, b);

    expect(normalized.start.toString()).toBe('2026-12-10');
    expect(normalized.end.toString()).toBe('2026-12-20');
    expect(isDateInRange(new CalendarDate(2026, 12, 15), { start: a, end: b })).toBe(true);
    expect(isDateInRange(new CalendarDate(2026, 12, 9), normalized)).toBe(false);
    expect(isRangeStart(b, normalized)).toBe(true);
    expect(isRangeEnd(a, normalized)).toBe(true);
  });

  it('builds single and range presets relative to reference date', () => {
    const ref = new CalendarDate(2026, 12, 15);
    const single = getDefaultPresets(ref);
    const ranges = getDefaultRangePresets(ref);

    expect(single.map((p) => p.id)).toEqual(['today', 'tomorrow', 'next-week']);
    expect(ranges.map((p) => p.id)).toEqual(['today', 'last-7-days', 'last-30-days', 'this-month']);
    expect(ranges[3]?.value.start.toString()).toBe('2026-12-01');
    expect(ranges[3]?.value.end.toString()).toBe('2026-12-31');
  });
});

describe('headless hooks', () => {
  it('navigates months, years, today, and views without DOM dependencies', () => {
    const ref = new CalendarDate(2026, 12, 15);
    const { result } = renderHook(() =>
      useCalendarNavigation({ defaultFocusedDate: ref, todayDate: ref, locale: 'en-US' }),
    );

    expect(result.current.monthLabel).toBe('December 2026');
    expect(result.current.weeks).toHaveLength(6);

    act(() => result.current.goToNextMonth());
    expect(result.current.monthLabel).toBe('January 2027');

    act(() => result.current.goToPreviousYear());
    expect(result.current.monthLabel).toBe('January 2026');

    act(() => result.current.goToToday());
    expect(result.current.monthLabel).toBe('December 2026');

    act(() => result.current.setView('month'));
    expect(result.current.view).toBe('month');
  });

  it('supports single-date selection, constraints, and allowDeselect', () => {
    const onChange = vi.fn();
    const min = new CalendarDate(2026, 12, 10);
    const { result } = renderHook(() =>
      useDateSelection({ minValue: min, allowDeselect: true, onChange }),
    );

    act(() => result.current.selectDate(new CalendarDate(2026, 12, 5)));
    expect(result.current.value).toBeNull();
    expect(onChange).not.toHaveBeenCalled();

    act(() => result.current.selectDate(new CalendarDate(2026, 12, 12)));
    expect(result.current.value?.toString()).toBe('2026-12-12');
    expect(result.current.isSelected(new CalendarDate(2026, 12, 12))).toBe(true);

    act(() => result.current.selectDate(new CalendarDate(2026, 12, 12)));
    expect(result.current.value).toBeNull();
  });

  it('supports range selection with reversed hover preview normalization', () => {
    const onChange = vi.fn();
    const { result } = renderHook(() => useRangeSelection({ onChange }));

    act(() => result.current.selectDate(new CalendarDate(2026, 12, 20)));
    expect(result.current.anchorDate?.toString()).toBe('2026-12-20');

    act(() => result.current.setHoveredDate(new CalendarDate(2026, 12, 10)));
    expect(result.current.isInRange(new CalendarDate(2026, 12, 15))).toBe(true);
    expect(result.current.isStart(new CalendarDate(2026, 12, 10))).toBe(true);
    expect(result.current.isEnd(new CalendarDate(2026, 12, 20))).toBe(true);

    act(() => result.current.selectDate(new CalendarDate(2026, 12, 10)));
    expect(result.current.anchorDate).toBeNull();
    expect(onChange).toHaveBeenCalledWith({
      start: new CalendarDate(2026, 12, 10),
      end: new CalendarDate(2026, 12, 20),
    });

    act(() => result.current.clear());
    expect(result.current.value).toBeNull();
  });
});
