import type { CalendarEvent, CalendarProps, CalendarViewMode } from './calendar.types';
import type { CalendarDate, CalendarDayCell } from '@ideasui/date-core';
import type { ReactNode } from 'react';

import { useCallback, useMemo, useState } from 'react';
import {
  buildWeekDays,
  coerceToCalendarDate,
  getLocalTimeZone,
  today,
  useCalendarNavigation,
  useDateSelection,
} from '@ideasui/date-core';

import { getNextCalendarView, mapToCoreView } from './calendar-utils';

export interface PreviewState {
  readonly key: string;
  readonly content: ReactNode;
  readonly events: readonly CalendarEvent[];
}

export interface CalendarOptions {
  readonly variant: NonNullable<CalendarProps['variant']>;
  readonly size: NonNullable<CalendarProps['size']>;
  readonly fullWidth: boolean;
  readonly locale: string;
  readonly fixedWeeks: boolean;
  readonly showOutsideDays: boolean;
  readonly showWeekNumbers: boolean;
  readonly showTodayButton: boolean;
  readonly showViewSwitcher: boolean;
  readonly allowDeselect: boolean;
  readonly isDisabled: boolean;
  readonly isReadOnly: boolean;
  readonly ariaLabel: string;
}

export interface CalendarController {
  readonly view: CalendarViewMode;
  readonly setView: (next: CalendarViewMode) => void;
  readonly selection: ReturnType<typeof useDateSelection>;
  readonly nav: ReturnType<typeof useCalendarNavigation>;
  readonly weekSlice: readonly (readonly CalendarDayCell[])[];
  readonly handlePrev: () => void;
  readonly handleNext: () => void;
  readonly handleToggleView: () => void;
  readonly handleToday: () => void;
  readonly handleSelectMonth: (month: number) => void;
  readonly handleSelectYear: (year: number) => void;
}

export function resolveCalendarOptions(props: Readonly<CalendarProps>): CalendarOptions {
  return {
    variant: props.variant ?? 'bordered',
    size: props.size ?? 'md',
    fullWidth: props.fullWidth ?? false,
    locale: props.locale ?? 'en-US',
    fixedWeeks: props.fixedWeeks ?? true,
    showOutsideDays: props.showOutsideDays ?? true,
    showWeekNumbers: props.showWeekNumbers ?? false,
    showTodayButton: props.showTodayButton ?? true,
    showViewSwitcher: props.showViewSwitcher ?? false,
    allowDeselect: props.allowDeselect ?? false,
    isDisabled: props.isDisabled ?? false,
    isReadOnly: props.isReadOnly ?? false,
    ariaLabel: props['aria-label'] ?? 'Calendar',
  };
}

export function useCalendarEventPreview(
  getDayDetails: CalendarProps['getDayDetails'],
  hasEvents: boolean,
): {
  readonly preview: PreviewState | null;
  readonly handlePreviewDay: (cell: CalendarDayCell, events: readonly CalendarEvent[]) => void;
  readonly handlePinDay: (cell: CalendarDayCell, events: readonly CalendarEvent[]) => void;
  readonly handleClearPreview: () => void;
  readonly handleDismissPreview: () => void;
} {
  const [hovered, setHovered] = useState<PreviewState | null>(null);
  const [pinned, setPinned] = useState<PreviewState | null>(null);

  const buildPreview = useCallback(
    (cell: CalendarDayCell, events: readonly CalendarEvent[]): PreviewState | null => {
      if (!getDayDetails && !hasEvents) {
        return null;
      }
      const content = getDayDetails ? getDayDetails(cell, events) : null;

      if (!content && events.length === 0) {
        return null;
      }

      return { key: cell.key, content, events };
    },
    [getDayDetails, hasEvents],
  );

  const handlePreviewDay = useCallback(
    (cell: CalendarDayCell, events: readonly CalendarEvent[]) => {
      const next = buildPreview(cell, events);

      if (!next) {
        return;
      }
      setHovered((prev) => (prev?.key === next.key ? prev : next));
    },
    [buildPreview],
  );
  const handlePinDay = useCallback(
    (cell: CalendarDayCell, events: readonly CalendarEvent[]) => {
      const next = buildPreview(cell, events);

      setHovered(null);
      setPinned((prev) => (prev?.key === next?.key ? prev : next));
    },
    [buildPreview],
  );
  const handleClearPreview = useCallback(() => {
    setHovered((prev) => (prev === null ? prev : null));
  }, []);
  const handleDismissPreview = useCallback(() => {
    setHovered(null);
    setPinned(null);
  }, []);

  return {
    preview: hovered ?? pinned,
    handlePreviewDay,
    handlePinDay,
    handleClearPreview,
    handleDismissPreview,
  };
}

function stepCalendarFocus(
  view: CalendarViewMode,
  direction: -1 | 1,
  nav: ReturnType<typeof useCalendarNavigation>,
): void {
  switch (view) {
    case 'week': {
      nav.setFocusedDate(nav.focusedDate.add({ days: direction * 7 }));
      break;
    }
    case 'month': {
      if (direction < 0) {
        nav.goToPreviousMonth();
      } else {
        nav.goToNextMonth();
      }
      break;
    }
    case 'year': {
      if (direction < 0) {
        nav.goToPreviousYear();
      } else {
        nav.goToNextYear();
      }
      break;
    }
    default: {
      nav.setFocusedDate(nav.focusedDate.add({ years: direction * 10 }));
      break;
    }
  }
}

interface CoercedCalendarDates {
  readonly value: CalendarDate | null | undefined;
  readonly defaultValue: CalendarDate | null;
  readonly focusedDate: CalendarDate | null | undefined;
  readonly defaultFocusedDate: CalendarDate | null;
}

function useCoercedCalendarDates(props: Readonly<CalendarProps>): CoercedCalendarDates {
  const { value, defaultValue, focusedDate, defaultFocusedDate } = props;

  return {
    value: useMemo(() => (value === undefined ? undefined : coerceToCalendarDate(value)), [value]),
    defaultValue: useMemo(() => coerceToCalendarDate(defaultValue), [defaultValue]),
    focusedDate: useMemo(
      () => (focusedDate === undefined ? undefined : coerceToCalendarDate(focusedDate)),
      [focusedDate],
    ),
    defaultFocusedDate: useMemo(
      () => coerceToCalendarDate(defaultFocusedDate),
      [defaultFocusedDate],
    ),
  };
}

export function useCalendarController(
  props: Readonly<CalendarProps>,
  opts: CalendarOptions,
): CalendarController {
  const {
    onChange,
    onFocusChange,
    view: controlledView,
    defaultView = 'month',
    onViewChange,
    firstDayOfWeek,
    minValue,
    maxValue,
    unavailableRanges,
    isDateUnavailable,
  } = props;
  const dates = useCoercedCalendarDates(props);
  const [internalView, setInternalView] = useState<CalendarViewMode>(defaultView);
  const view = controlledView ?? internalView;

  const setView = useCallback(
    (next: CalendarViewMode) => {
      if (controlledView === undefined) {
        setInternalView(next);
      }
      onViewChange?.(next);
    },
    [controlledView, onViewChange],
  );

  const selection = useDateSelection({
    value: dates.value,
    defaultValue: dates.defaultValue,
    onChange,
    minValue,
    maxValue,
    unavailableRanges,
    isDateUnavailable,
    isDisabled: opts.isDisabled,
    isReadOnly: opts.isReadOnly,
    allowDeselect: opts.allowDeselect,
  });

  const nav = useCalendarNavigation({
    focusedDate: dates.focusedDate ?? undefined,
    defaultFocusedDate: dates.defaultFocusedDate ?? selection.value ?? undefined,
    onFocusChange,
    view: mapToCoreView(view),
    locale: opts.locale,
    firstDayOfWeek,
    fixedWeeks: opts.fixedWeeks,
    minValue,
    maxValue,
    unavailableRanges,
    isDateUnavailable,
  });

  const weekSlice = useMemo(
    () =>
      view === 'week'
        ? [
            buildWeekDays(nav.focusedDate, {
              locale: opts.locale,
              firstDayOfWeek,
              minValue,
              maxValue,
              unavailableRanges,
              isDateUnavailable,
            }),
          ]
        : nav.weeks,
    [
      view,
      nav.focusedDate,
      nav.weeks,
      opts.locale,
      firstDayOfWeek,
      minValue,
      maxValue,
      unavailableRanges,
      isDateUnavailable,
    ],
  );

  const handlePrev = useCallback(() => stepCalendarFocus(view, -1, nav), [view, nav]);
  const handleNext = useCallback(() => stepCalendarFocus(view, 1, nav), [view, nav]);
  const handleToggleView = useCallback(() => setView(getNextCalendarView(view)), [view, setView]);
  const handleToday = useCallback(() => {
    const now = today(getLocalTimeZone());

    nav.setFocusedDate(now);
    selection.selectDate(now);
    if (view === 'year' || view === 'decade') {
      setView('month');
    }
  }, [nav, selection, view, setView]);
  const handleSelectMonth = useCallback(
    (month: number) => {
      nav.setFocusedDate(nav.focusedDate.set({ month }));
      setView('month');
    },
    [nav, setView],
  );
  const handleSelectYear = useCallback(
    (year: number) => {
      nav.setFocusedDate(nav.focusedDate.set({ year }));
      setView('year');
    },
    [nav, setView],
  );

  return {
    view,
    setView,
    selection,
    nav,
    weekSlice,
    handlePrev,
    handleNext,
    handleToggleView,
    handleToday,
    handleSelectMonth,
    handleSelectYear,
  };
}
