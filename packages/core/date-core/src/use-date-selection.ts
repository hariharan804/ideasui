import type { UseDateSelectionOptions } from './date-core.types';
import type { CalendarDate, DateValue } from '@internationalized/date';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { isSameDay, toCalendarDate } from '@internationalized/date';

import { isDateDisabled } from './date-calendar';

export interface UseDateSelectionReturn {
  readonly value: CalendarDate | null;
  readonly selectDate: (date: DateValue) => void;
  readonly clear: () => void;
  readonly isSelected: (date: DateValue) => boolean;
}

/**
 * DOM-free headless hook for controlled or uncontrolled single-date selection.
 * Uses a ref-stabilized `onChange` callback so day cells stay memoized on mobile and Web.
 */
export function useDateSelection(
  options: Readonly<UseDateSelectionOptions> = {},
): UseDateSelectionReturn {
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
    allowDeselect = false,
  } = options;

  const isControlled = controlledValue !== undefined;
  const [internalValue, setInternalValue] = useState<CalendarDate | null>(() =>
    defaultValue ? toCalendarDate(defaultValue) : null,
  );

  const value = useMemo(() => {
    if (isControlled) {
      return controlledValue ? toCalendarDate(controlledValue) : null;
    }

    return internalValue;
  }, [isControlled, controlledValue, internalValue]);

  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const commit = useCallback(
    (next: CalendarDate | null) => {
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

      if (
        isDateDisabled(target, {
          minValue,
          maxValue,
          unavailableRanges,
          isDateUnavailable,
        })
      ) {
        return;
      }

      if (allowDeselect && value && isSameDay(value, target)) {
        commit(null);

        return;
      }

      commit(target);
    },
    [
      isDisabled,
      isReadOnly,
      minValue,
      maxValue,
      unavailableRanges,
      isDateUnavailable,
      allowDeselect,
      value,
      commit,
    ],
  );

  const clear = useCallback(() => {
    if (isDisabled || isReadOnly) {
      return;
    }
    commit(null);
  }, [isDisabled, isReadOnly, commit]);

  const isSelected = useCallback(
    (date: DateValue) => (value ? isSameDay(value, toCalendarDate(date)) : false),
    [value],
  );

  return useMemo(
    () => ({ value, selectDate, clear, isSelected }),
    [value, selectDate, clear, isSelected],
  );
}
