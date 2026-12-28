import type {
  CalendarDayCell,
  CalendarMonthItem,
  CalendarView,
  CalendarYearItem,
  UseCalendarNavigationOptions,
} from './date-core.types';
import type { CalendarDate, DateValue } from '@internationalized/date';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getLocalTimeZone, toCalendarDate, today } from '@internationalized/date';

import { buildDecadeGrid, buildMonthMatrix, buildYearGrid, clampDate } from './date-calendar';
import { formatMonthYear, getWeekdayNames } from './date-format';

export interface UseCalendarNavigationReturn {
  readonly focusedDate: CalendarDate;
  readonly view: CalendarView;
  readonly monthLabel: string;
  readonly weekdays: readonly string[];
  readonly weeks: readonly (readonly CalendarDayCell[])[];
  readonly months: readonly CalendarMonthItem[];
  readonly years: readonly CalendarYearItem[];
  readonly setFocusedDate: (date: DateValue) => void;
  readonly setView: (view: CalendarView) => void;
  readonly goToPreviousMonth: () => void;
  readonly goToNextMonth: () => void;
  readonly goToPreviousYear: () => void;
  readonly goToNextYear: () => void;
  readonly goToToday: () => void;
}

/**
 * DOM-free headless hook managing calendar focus, view mode (`day` / `month` / `year`),
 * and memoized grid data. Works identically in Web, React Native, and standalone Calendar apps.
 */
export function useCalendarNavigation(
  options: Readonly<UseCalendarNavigationOptions> = {},
): UseCalendarNavigationReturn {
  const {
    focusedDate: controlledFocused,
    defaultFocusedDate,
    onFocusChange,
    view: controlledView,
    defaultView = 'day',
    onViewChange,
    locale = 'en-US',
    firstDayOfWeek,
    fixedWeeks = true,
    todayDate,
    minValue,
    maxValue,
    unavailableRanges,
    isDateUnavailable,
  } = options;

  const resolvedToday = useMemo(() => todayDate ?? today(getLocalTimeZone()), [todayDate]);
  const [internalFocused, setInternalFocused] = useState<CalendarDate>(() =>
    defaultFocusedDate ? toCalendarDate(defaultFocusedDate) : resolvedToday,
  );
  const [internalView, setInternalView] = useState<CalendarView>(defaultView);

  const isControlledFocused = controlledFocused !== undefined;
  const focusedDate = useMemo(
    () => (isControlledFocused ? toCalendarDate(controlledFocused) : internalFocused),
    [isControlledFocused, controlledFocused, internalFocused],
  );
  const view = controlledView ?? internalView;

  const onFocusChangeRef = useRef(onFocusChange);
  const onViewChangeRef = useRef(onViewChange);

  useEffect(() => {
    onFocusChangeRef.current = onFocusChange;
  }, [onFocusChange]);

  useEffect(() => {
    onViewChangeRef.current = onViewChange;
  }, [onViewChange]);

  const setFocusedDate = useCallback(
    (next: DateValue) => {
      const clamped = clampDate(toCalendarDate(next), minValue, maxValue);

      if (!isControlledFocused) {
        setInternalFocused(clamped);
      }
      onFocusChangeRef.current?.(clamped);
    },
    [isControlledFocused, minValue, maxValue],
  );

  const setView = useCallback(
    (nextView: CalendarView) => {
      if (controlledView === undefined) {
        setInternalView(nextView);
      }
      onViewChangeRef.current?.(nextView);
    },
    [controlledView],
  );

  const focusedRef = useRef(focusedDate);

  useEffect(() => {
    focusedRef.current = focusedDate;
  }, [focusedDate]);

  const goToPreviousMonth = useCallback(() => {
    setFocusedDate(focusedRef.current.subtract({ months: 1 }));
  }, [setFocusedDate]);

  const goToNextMonth = useCallback(() => {
    setFocusedDate(focusedRef.current.add({ months: 1 }));
  }, [setFocusedDate]);

  const goToPreviousYear = useCallback(() => {
    setFocusedDate(focusedRef.current.subtract({ years: 1 }));
  }, [setFocusedDate]);

  const goToNextYear = useCallback(() => {
    setFocusedDate(focusedRef.current.add({ years: 1 }));
  }, [setFocusedDate]);

  const goToToday = useCallback(() => {
    setFocusedDate(resolvedToday);
  }, [resolvedToday, setFocusedDate]);

  const monthLabel = useMemo(() => formatMonthYear(focusedDate, locale), [focusedDate, locale]);
  const weekdays = useMemo(
    () => getWeekdayNames(locale, 'short', firstDayOfWeek),
    [locale, firstDayOfWeek],
  );
  const weeks = useMemo(
    () =>
      buildMonthMatrix(focusedDate, {
        locale,
        firstDayOfWeek,
        fixedWeeks,
        todayDate: resolvedToday,
        minValue,
        maxValue,
        unavailableRanges,
        isDateUnavailable,
      }),
    [
      focusedDate,
      locale,
      firstDayOfWeek,
      fixedWeeks,
      resolvedToday,
      minValue,
      maxValue,
      unavailableRanges,
      isDateUnavailable,
    ],
  );
  const months = useMemo(
    () => buildYearGrid(focusedDate.year, { locale, minValue, maxValue, todayDate: resolvedToday }),
    [focusedDate.year, locale, minValue, maxValue, resolvedToday],
  );
  const years = useMemo(
    () => buildDecadeGrid(focusedDate.year, { minValue, maxValue, todayDate: resolvedToday }),
    [focusedDate.year, minValue, maxValue, resolvedToday],
  );

  return useMemo(
    () => ({
      focusedDate,
      view,
      monthLabel,
      weekdays,
      weeks,
      months,
      years,
      setFocusedDate,
      setView,
      goToPreviousMonth,
      goToNextMonth,
      goToPreviousYear,
      goToNextYear,
      goToToday,
    }),
    [
      focusedDate,
      view,
      monthLabel,
      weekdays,
      weeks,
      months,
      years,
      setFocusedDate,
      setView,
      goToPreviousMonth,
      goToNextMonth,
      goToPreviousYear,
      goToNextYear,
      goToToday,
    ],
  );
}
