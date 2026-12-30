import type { RangeCalendarProps } from './range-calendar.types';
import type { RangeMonthModel } from './range-calendar-month';
import type { RangeBounds } from './range-calendar-utils';
import type { CalendarDate, DateConstraints, DateRange, FirstDayOfWeek } from '@ideasui/date-core';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  buildMonthMatrix,
  coerceToCalendarDate,
  formatMonthYear,
  getLocalTimeZone,
  getWeekdayNames,
  isDateDisabled,
  normalizeRange,
  today,
} from '@ideasui/date-core';

import {
  computeRangeBounds,
  getSpanDays,
  getWeekdayHeaders,
  hasUnavailableDateInRange,
  toDateInt,
} from './range-calendar-utils';

export interface RangeCalendarOptions {
  readonly visibleMonths: 1 | 2 | 3;
  readonly pageBehavior: 'single' | 'visible';
  readonly variant: NonNullable<RangeCalendarProps['variant']>;
  readonly size: NonNullable<RangeCalendarProps['size']>;
  readonly fullWidth: boolean;
  readonly locale: string;
  readonly fixedWeeks: boolean;
  readonly showOutsideDays: boolean;
  readonly showFooter: boolean;
  readonly allowsNonContiguousRanges: boolean;
  readonly isDisabled: boolean;
  readonly isReadOnly: boolean;
  readonly ariaLabel: string;
}

export function resolveRangeCalendarOptions(
  props: Readonly<RangeCalendarProps>,
): RangeCalendarOptions {
  return {
    visibleMonths: props.visibleMonths ?? 2,
    pageBehavior: props.pageBehavior ?? 'single',
    variant: props.variant ?? 'bordered',
    size: props.size ?? 'md',
    fullWidth: props.fullWidth ?? false,
    locale: props.locale ?? 'en-US',
    fixedWeeks: props.fixedWeeks ?? true,
    showOutsideDays: props.showOutsideDays ?? false,
    showFooter: props.showFooter ?? true,
    allowsNonContiguousRanges: props.allowsNonContiguousRanges ?? false,
    isDisabled: props.isDisabled ?? false,
    isReadOnly: props.isReadOnly ?? false,
    ariaLabel: props['aria-label'] ?? 'Date range calendar',
  };
}

export interface RangeCalendarController {
  readonly value: DateRange | null;
  readonly anchorDate: CalendarDate | null;
  readonly bounds: RangeBounds | null;
  readonly focusedDate: CalendarDate;
  readonly months: readonly RangeMonthModel[];
  readonly titles: readonly { readonly id: string; readonly label: string }[];
  readonly handleSelectDay: (date: CalendarDate) => void;
  readonly handleFocusDay: (date: CalendarDate) => void;
  readonly handleHoverDay: (date: CalendarDate) => void;
  readonly handleClearHover: () => void;
  readonly handleClear: () => void;
  readonly handlePrev: () => void;
  readonly handleNext: () => void;
}

function isRangeAllowed(
  range: DateRange,
  opts: RangeCalendarOptions,
  constraints: DateConstraints,
  minSpanDays?: number,
  maxSpanDays?: number,
): boolean {
  const span = getSpanDays(range.start, range.end);

  if (minSpanDays !== undefined && span < minSpanDays) {
    return false;
  }
  if (maxSpanDays !== undefined && span > maxSpanDays) {
    return false;
  }
  if (!opts.allowsNonContiguousRanges && hasUnavailableDateInRange(range, constraints)) {
    return false;
  }

  return true;
}

function useRangeMonths(
  focusedDate: CalendarDate,
  opts: RangeCalendarOptions,
  constraints: DateConstraints,
  firstDayOfWeek?: FirstDayOfWeek,
): readonly RangeMonthModel[] {
  const weekdays = useMemo(
    () => getWeekdayNames(opts.locale, 'short', firstDayOfWeek),
    [opts.locale, firstDayOfWeek],
  );

  return useMemo<readonly RangeMonthModel[]>(() => {
    const items: RangeMonthModel[] = [];

    for (let offset = 0; offset < opts.visibleMonths; offset += 1) {
      const monthDate = focusedDate.add({ months: offset });
      const weeks = buildMonthMatrix(monthDate, {
        locale: opts.locale,
        firstDayOfWeek,
        fixedWeeks: opts.fixedWeeks,
        ...constraints,
      });

      items.push({
        id: `${monthDate.year}-${monthDate.month}`,
        label: formatMonthYear(monthDate, opts.locale),
        weeks,
        weekdayHeaders: getWeekdayHeaders(weekdays, weeks[0] ?? []),
      });
    }

    return items;
  }, [
    focusedDate,
    opts.visibleMonths,
    opts.locale,
    opts.fixedWeeks,
    firstDayOfWeek,
    constraints,
    weekdays,
  ]);
}

function useEscapeCancel(active: boolean, onCancel: () => void): void {
  useEffect(() => {
    if (!active) {
      return;
    }
    const handleKey = (event: globalThis.KeyboardEvent): void => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onCancel();
      }
    };

    document.addEventListener('keydown', handleKey);

    return () => document.removeEventListener('keydown', handleKey);
  }, [active, onCancel]);
}

function getMonthIndex(date: CalendarDate): number {
  return date.year * 12 + (date.month - 1);
}

function useRangeFocus(
  props: Readonly<RangeCalendarProps>,
  step: number,
  visibleMonths: 1 | 2 | 3,
): {
  readonly visibleStart: CalendarDate;
  readonly focusedDate: CalendarDate;
  readonly setFocus: (next: CalendarDate) => void;
  readonly handlePrev: () => void;
  readonly handleNext: () => void;
} {
  const { focusedDate: controlledFocus, defaultFocusedDate, defaultValue, onFocusChange } = props;
  const isFocusControlled = controlledFocus !== undefined;
  const initialFocus = useMemo(
    () =>
      coerceToCalendarDate(defaultFocusedDate) ??
      (defaultValue ? normalizeRange(defaultValue.start, defaultValue.end).start : null) ??
      today(getLocalTimeZone()),
    [defaultFocusedDate, defaultValue],
  );
  const [internalFocus, setInternalFocus] = useState<CalendarDate>(initialFocus);
  const [visibleStart, setVisibleStart] = useState<CalendarDate>(initialFocus);
  const focusedDate = useMemo(
    () =>
      isFocusControlled ? (coerceToCalendarDate(controlledFocus) ?? internalFocus) : internalFocus,
    [isFocusControlled, controlledFocus, internalFocus],
  );
  const setFocus = useCallback(
    (next: CalendarDate) => {
      if (!isFocusControlled) {
        setInternalFocus(next);
      }
      const nextIdx = getMonthIndex(next);
      const startIdx = getMonthIndex(visibleStart);
      const endIdx = startIdx + visibleMonths - 1;

      if (nextIdx < startIdx) {
        setVisibleStart(next);
      } else if (nextIdx > endIdx) {
        setVisibleStart(next.subtract({ months: visibleMonths - 1 }));
      }
      onFocusChange?.(next);
    },
    [isFocusControlled, visibleStart, visibleMonths, onFocusChange],
  );
  const handlePrev = useCallback(() => {
    const nextStart = visibleStart.subtract({ months: step });

    setVisibleStart(nextStart);
    if (!isFocusControlled) {
      setInternalFocus(nextStart);
    }
    onFocusChange?.(nextStart);
  }, [visibleStart, step, isFocusControlled, onFocusChange]);
  const handleNext = useCallback(() => {
    const nextStart = visibleStart.add({ months: step });

    setVisibleStart(nextStart);
    if (!isFocusControlled) {
      setInternalFocus(nextStart);
    }
    onFocusChange?.(nextStart);
  }, [visibleStart, step, isFocusControlled, onFocusChange]);

  return { visibleStart, focusedDate, setFocus, handlePrev, handleNext };
}

export function useRangeCalendar(
  props: Readonly<RangeCalendarProps>,
  opts: RangeCalendarOptions,
): RangeCalendarController {
  const {
    value: controlledValue,
    defaultValue = null,
    onChange,
    firstDayOfWeek,
    minValue,
    maxValue,
    minSpanDays,
    maxSpanDays,
    unavailableRanges,
    isDateUnavailable,
  } = props;

  const isValueControlled = controlledValue !== undefined;
  const [internalValue, setInternalValue] = useState<DateRange | null>(defaultValue);
  const [anchorDate, setAnchorDate] = useState<CalendarDate | null>(null);
  const [hoveredDate, setHoveredDate] = useState<CalendarDate | null>(null);
  const lastHoveredIntRef = useRef<number | null>(null);
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const step = opts.pageBehavior === 'visible' ? opts.visibleMonths : 1;
  const { visibleStart, focusedDate, setFocus, handlePrev, handleNext } = useRangeFocus(
    props,
    step,
    opts.visibleMonths,
  );
  const value = isValueControlled ? (controlledValue ?? null) : internalValue;
  const constraints = useMemo<DateConstraints>(
    () => ({ minValue, maxValue, unavailableRanges, isDateUnavailable }),
    [minValue, maxValue, unavailableRanges, isDateUnavailable],
  );

  const commit = useCallback(
    (next: DateRange | null) => {
      if (!isValueControlled) {
        setInternalValue(next);
      }
      onChangeRef.current?.(next);
    },
    [isValueControlled],
  );

  const handleSelectDay = useCallback(
    (date: CalendarDate) => {
      if (opts.isDisabled || opts.isReadOnly || isDateDisabled(date, constraints)) {
        return;
      }

      if (!anchorDate) {
        setAnchorDate(date);
        setHoveredDate(date);
        lastHoveredIntRef.current = toDateInt(date);

        return;
      }

      const candidate = normalizeRange(anchorDate, date);

      if (!isRangeAllowed(candidate, opts, constraints, minSpanDays, maxSpanDays)) {
        setAnchorDate(date);
        setHoveredDate(date);
        lastHoveredIntRef.current = toDateInt(date);

        return;
      }

      setAnchorDate(null);
      setHoveredDate(null);
      lastHoveredIntRef.current = null;
      commit(candidate);
    },
    [opts, constraints, anchorDate, minSpanDays, maxSpanDays, commit],
  );

  const handleHoverDay = useCallback(
    (date: CalendarDate) => {
      if (!anchorDate) {
        return;
      }
      const nextInt = toDateInt(date);

      if (lastHoveredIntRef.current === nextInt) {
        return;
      }
      lastHoveredIntRef.current = nextInt;
      setHoveredDate(date);
    },
    [anchorDate],
  );

  const handleClearHover = useCallback(() => {
    if (lastHoveredIntRef.current === null) {
      return;
    }
    lastHoveredIntRef.current = null;
    setHoveredDate(null);
  }, []);

  const handleClear = useCallback(() => {
    if (opts.isDisabled || opts.isReadOnly) {
      return;
    }
    setAnchorDate(null);
    setHoveredDate(null);
    lastHoveredIntRef.current = null;
    commit(null);
  }, [opts.isDisabled, opts.isReadOnly, commit]);

  const cancelAnchor = useCallback(() => {
    setAnchorDate(null);
    setHoveredDate(null);
    lastHoveredIntRef.current = null;
  }, []);

  useEscapeCancel(Boolean(anchorDate), cancelAnchor);

  const months = useRangeMonths(visibleStart, opts, constraints, firstDayOfWeek);
  const titles = useMemo(
    () => months.map((item) => ({ id: item.id, label: item.label })),
    [months],
  );
  const bounds = useMemo(
    () => computeRangeBounds(value, anchorDate, hoveredDate),
    [value, anchorDate, hoveredDate],
  );

  const handleFocusDay = useCallback(
    (date: CalendarDate) => {
      setFocus(date);
      if (anchorDate) {
        const nextInt = toDateInt(date);

        if (lastHoveredIntRef.current !== nextInt) {
          lastHoveredIntRef.current = nextInt;
          setHoveredDate(date);
        }
      }
    },
    [setFocus, anchorDate],
  );

  return {
    value,
    anchorDate,
    bounds,
    focusedDate,
    months,
    titles,
    handleSelectDay,
    handleFocusDay,
    handleHoverDay,
    handleClearHover,
    handleClear,
    handlePrev,
    handleNext,
  };
}
