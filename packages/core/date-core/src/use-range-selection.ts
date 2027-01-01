import type { DateRange, PartialDateRange, UseRangeSelectionOptions } from './date-core.types';
import type { CalendarDate, DateValue } from '@internationalized/date';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { toCalendarDate } from '@internationalized/date';

import { isDateDisabled } from './date-calendar';
import { isDateInRange, isRangeEnd, isRangeStart, normalizeRange } from './date-range';

export interface UseRangeSelectionReturn {
  readonly value: DateRange | null;
  readonly anchorDate: CalendarDate | null;
  readonly previewRange: PartialDateRange | null;
  readonly selectDate: (date: DateValue) => void;
  readonly setHoveredDate: (date: DateValue | null) => void;
  readonly clear: () => void;
  readonly isInRange: (date: DateValue) => boolean;
  readonly isStart: (date: DateValue) => boolean;
  readonly isEnd: (date: DateValue) => boolean;
}

/**
 * DOM-free headless hook for controlled or uncontrolled date-range selection with hover preview.
 * Handles reversed selections automatically via `normalizeRange`.
 */
export function useRangeSelection(
  options: Readonly<UseRangeSelectionOptions> = {},
): UseRangeSelectionReturn {
  const {
    value: controlledValue,
    defaultValue = null,
    onChange,
    minValue,
    maxValue,
    unavailableRanges,
    isDateUnavailable,
    isDisabled = false,
    isReadOnly = false,
  } = options;

  const isControlled = controlledValue !== undefined;
  const [internalValue, setInternalValue] = useState<DateRange | null>(defaultValue);
  const [anchorDate, setAnchorDate] = useState<CalendarDate | null>(null);
  const [hoveredState, setHoveredState] = useState<CalendarDate | null>(null);

  const value = isControlled ? (controlledValue ?? null) : internalValue;
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const commit = useCallback(
    (next: DateRange | null) => {
      if (!isControlled) {
        setInternalValue(next);
      }
      onChangeRef.current?.(next);
    },
    [isControlled],
  );

  const selectDate = useCallback(
    (date: DateValue) => {
      if (isDisabled || isReadOnly) {
        return;
      }

      const target = toCalendarDate(date);

      if (isDateDisabled(target, { minValue, maxValue, unavailableRanges, isDateUnavailable })) {
        return;
      }

      if (!anchorDate) {
        setAnchorDate(target);
        setHoveredState(target);

        return;
      }

      const range = normalizeRange(anchorDate, target);

      setAnchorDate(null);
      setHoveredState(null);
      commit(range);
    },
    [
      isDisabled,
      isReadOnly,
      minValue,
      maxValue,
      unavailableRanges,
      isDateUnavailable,
      anchorDate,
      commit,
    ],
  );

  const setHoveredDate = useCallback(
    (date: DateValue | null) => {
      if (!anchorDate) {
        return;
      }
      setHoveredState(date ? toCalendarDate(date) : null);
    },
    [anchorDate],
  );

  const clear = useCallback(() => {
    if (isDisabled || isReadOnly) {
      return;
    }
    setAnchorDate(null);
    setHoveredState(null);
    commit(null);
  }, [isDisabled, isReadOnly, commit]);

  const previewRange = useMemo<PartialDateRange | null>(() => {
    if (anchorDate) {
      return hoveredState ? normalizeRange(anchorDate, hoveredState) : { start: anchorDate };
    }

    return value;
  }, [anchorDate, hoveredState, value]);

  const isInRange = useCallback(
    (date: DateValue) => isDateInRange(date, previewRange),
    [previewRange],
  );
  const isStart = useCallback(
    (date: DateValue) => isRangeStart(date, previewRange),
    [previewRange],
  );
  const isEnd = useCallback((date: DateValue) => isRangeEnd(date, previewRange), [previewRange]);

  return useMemo(
    () => ({
      value,
      anchorDate,
      previewRange,
      selectDate,
      setHoveredDate,
      clear,
      isInRange,
      isStart,
      isEnd,
    }),
    [value, anchorDate, previewRange, selectDate, setHoveredDate, clear, isInRange, isStart, isEnd],
  );
}
