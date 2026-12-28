import type { CalendarEvent, CalendarProps } from './calendar.types';
import type { CalendarController, CalendarOptions, PreviewState } from './use-calendar-controller';
import type { CalendarDate, CalendarDayCell } from '@ideasui/date-core';
import type { calendar as calendarRecipe } from '@ideasui/theme/recipes';
import type { ReactElement } from 'react';

import { forwardRef, memo, useCallback, useEffect, useMemo, useRef } from 'react';
import { toISODate } from '@ideasui/date-core';
import { calendar as calendarRecipeFn } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { CalendarHeader } from './calendar-header';
import { CalendarDaysGrid, CalendarEventBar, CalendarPeriodGrid } from './calendar-views';
import {
  buildEventsMap,
  buildMonthItems,
  buildYearItems,
  getCalendarHeaderLabel,
  getWeekdayHeaders,
} from './calendar-utils';
import {
  resolveCalendarOptions,
  useCalendarController,
  useCalendarEventPreview,
} from './use-calendar-controller';

function CalendarHeaderSlot({
  props,
  opts,
  ctrl,
  headerLabel,
  styles,
}: Readonly<{
  readonly props: Readonly<CalendarProps>;
  readonly opts: CalendarOptions;
  readonly ctrl: CalendarController;
  readonly headerLabel: string;
  readonly styles: ReturnType<typeof calendarRecipe>;
}>): ReactElement {
  if (props.renderHeader) {
    return (
      <>
        {props.renderHeader({
          view: ctrl.view,
          label: headerLabel,
          focusedDate: ctrl.nav.focusedDate,
          onPrev: ctrl.handlePrev,
          onNext: ctrl.handleNext,
          onToday: ctrl.handleToday,
          onToggleView: ctrl.handleToggleView,
          onViewChange: ctrl.setView,
        })}
      </>
    );
  }

  return (
    <CalendarHeader
      classNames={props.classNames}
      label={headerLabel}
      showViewSwitcher={opts.showViewSwitcher}
      slotProps={props.slotProps}
      styles={styles}
      view={ctrl.view}
      onNext={ctrl.handleNext}
      onPrev={ctrl.handlePrev}
      onToggleView={ctrl.handleToggleView}
      onViewChange={ctrl.setView}
    />
  );
}

function CalendarBody({
  props,
  opts,
  ctrl,
  headerLabel,
  styles,
  eventsMap,
  hasPreview,
  preview,
  weekdayHeaders,
  monthItems,
  yearItems,
  onPreviewDay,
  onFocusDay,
  onPinDay,
  onClearPreview,
  onDismissPreview,
}: Readonly<{
  readonly props: Readonly<CalendarProps>;
  readonly opts: CalendarOptions;
  readonly ctrl: CalendarController;
  readonly headerLabel: string;
  readonly styles: ReturnType<typeof calendarRecipe>;
  readonly eventsMap: ReadonlyMap<string, readonly CalendarEvent[]>;
  readonly hasPreview: boolean;
  readonly preview: PreviewState | null;
  readonly weekdayHeaders: readonly { readonly id: string; readonly label: string }[];
  readonly monthItems: ReturnType<typeof buildMonthItems>;
  readonly yearItems: ReturnType<typeof buildYearItems>;
  readonly onPreviewDay: (cell: CalendarDayCell, events: readonly CalendarEvent[]) => void;
  readonly onFocusDay: (date: CalendarDate) => void;
  readonly onPinDay: (cell: CalendarDayCell, events: readonly CalendarEvent[]) => void;
  readonly onClearPreview: () => void;
  readonly onDismissPreview: () => void;
}>): ReactElement {
  if (ctrl.view === 'year') {
    return (
      <CalendarPeriodGrid
        classNames={props.classNames}
        items={monthItems}
        styles={styles}
        onSelect={ctrl.handleSelectMonth}
      />
    );
  }

  if (ctrl.view === 'decade') {
    return (
      <CalendarPeriodGrid
        classNames={props.classNames}
        items={yearItems}
        styles={styles}
        onSelect={ctrl.handleSelectYear}
      />
    );
  }

  return (
    <div className="flex flex-col gap-2" onMouseLeave={hasPreview ? onClearPreview : undefined}>
      <CalendarDaysGrid
        classNames={props.classNames}
        eventsMap={eventsMap}
        firstDayOfWeek={props.firstDayOfWeek}
        focusedKey={toISODate(ctrl.nav.focusedDate) ?? undefined}
        hasPreview={hasPreview}
        label={headerLabel}
        locale={opts.locale}
        renderDay={props.renderDay}
        selectedDate={ctrl.selection.value}
        showOutsideDays={opts.showOutsideDays}
        showWeekNumbers={opts.showWeekNumbers}
        slotProps={props.slotProps}
        styles={styles}
        weekdayHeaders={weekdayHeaders}
        weeks={ctrl.weekSlice}
        onFocusDay={onFocusDay}
        onPinDay={onPinDay}
        onPreviewDay={onPreviewDay}
        onSelectDay={ctrl.selection.selectDate}
      />
      {hasPreview ? (
        <CalendarEventBar
          cellKey={preview?.key ?? null}
          className={props.classNames?.eventBar}
          content={preview?.content ?? null}
          events={preview?.events ?? []}
          slotProps={props.slotProps?.eventBar}
          styles={styles}
          onDismiss={onDismissPreview}
          onEventClick={props.onEventClick}
        />
      ) : null}
    </div>
  );
}

const CalendarInner = forwardRef<HTMLDivElement, CalendarProps>((props, ref): ReactElement => {
  const opts = resolveCalendarOptions(props);
  const ctrl = useCalendarController(props, opts);
  const styles = useMemo(
    () =>
      calendarRecipeFn({
        variant: opts.variant,
        size: opts.size,
        fullWidth: opts.fullWidth,
      }),
    [opts.variant, opts.size, opts.fullWidth],
  );
  const eventsMap = useMemo(() => buildEventsMap(props.events), [props.events]);
  const hasEvents = Boolean(props.events && props.events.length > 0);
  const hasPreview = Boolean(props.getDayDetails) || hasEvents;
  const { preview, handlePreviewDay, handlePinDay, handleClearPreview, handleDismissPreview } =
    useCalendarEventPreview(props.getDayDetails, hasEvents);
  const headerLabel = getCalendarHeaderLabel(
    ctrl.view,
    ctrl.nav.monthLabel,
    ctrl.nav.focusedDate,
    ctrl.nav.years,
  );
  const weekdayHeaders = useMemo(
    () => getWeekdayHeaders(ctrl.nav.weekdays, ctrl.weekSlice[0] ?? []),
    [ctrl.nav.weekdays, ctrl.weekSlice],
  );
  const monthItems = useMemo(
    () => buildMonthItems(ctrl.nav.months, ctrl.nav.focusedDate.year, ctrl.selection.value),
    [ctrl.nav.months, ctrl.nav.focusedDate.year, ctrl.selection.value],
  );
  const yearItems = useMemo(
    () => buildYearItems(ctrl.nav.years, ctrl.selection.value),
    [ctrl.nav.years, ctrl.selection.value],
  );

  const rootRef = useRef<HTMLDivElement | null>(null);
  const keyboardNavRef = useRef(false);
  const focusedKey = toISODate(ctrl.nav.focusedDate) ?? undefined;
  const setRefs = useCallback(
    (node: HTMLDivElement | null) => {
      rootRef.current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    },
    [ref],
  );
  const handleFocusDay = useCallback(
    (next: CalendarDate) => {
      keyboardNavRef.current = true;
      ctrl.nav.setFocusedDate(next);
    },
    [ctrl.nav],
  );

  useEffect(() => {
    if (!keyboardNavRef.current || !focusedKey) {
      return;
    }
    keyboardNavRef.current = false;
    const target = rootRef.current?.querySelector<HTMLButtonElement>(
      `[data-slot="calendar-cell"][aria-label="${focusedKey}"]`,
    );

    target?.focus();
  }, [focusedKey]);

  return (
    <div
      ref={setRefs}
      aria-label={opts.ariaLabel}
      data-disabled={opts.isDisabled || undefined}
      data-slot="calendar"
      data-view={ctrl.view}
      {...props.slotProps?.base}
      className={cn(
        styles.base(),
        props.classNames?.base,
        props.slotProps?.base?.className,
        props.className,
      )}
    >
      <CalendarHeaderSlot
        ctrl={ctrl}
        headerLabel={headerLabel}
        opts={opts}
        props={props}
        styles={styles}
      />

      <CalendarBody
        ctrl={ctrl}
        eventsMap={eventsMap}
        hasPreview={hasPreview}
        headerLabel={headerLabel}
        monthItems={monthItems}
        opts={opts}
        preview={preview}
        props={props}
        styles={styles}
        weekdayHeaders={weekdayHeaders}
        yearItems={yearItems}
        onClearPreview={handleClearPreview}
        onDismissPreview={handleDismissPreview}
        onFocusDay={handleFocusDay}
        onPinDay={handlePinDay}
        onPreviewDay={handlePreviewDay}
      />

      {opts.showTodayButton ? (
        <div
          data-slot="calendar-footer"
          {...props.slotProps?.footer}
          className={cn(
            styles.footer(),
            props.classNames?.footer,
            props.slotProps?.footer?.className,
          )}
        >
          <button
            className={cn(styles.todayButton(), props.classNames?.todayButton)}
            type="button"
            onClick={ctrl.handleToday}
          >
            Today
          </button>
        </div>
      ) : null}
    </div>
  );
});

CalendarInner.displayName = 'IdeasUI.Calendar';

export const Calendar = memo(CalendarInner);
Calendar.displayName = 'IdeasUI.Calendar';
