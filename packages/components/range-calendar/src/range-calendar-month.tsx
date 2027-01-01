import type {
  RangeCalendarClassNames,
  RangeCalendarDayState,
  RangeCalendarProps,
  RangeCalendarSlotProps,
} from './range-calendar.types';
import type { RangeBounds } from './range-calendar-utils';
import type { CalendarDate, CalendarDayCell } from '@ideasui/date-core';
import type { RangeCalendarReturnType } from '@ideasui/theme/recipes';
import type { KeyboardEvent, ReactElement } from 'react';

import { memo } from 'react';
import { getNextCalendarGridDate } from '@ideasui/date-core';
import { cn } from '@ideasui/utils';

import { toDateInt } from './range-calendar-utils';

export interface RangeMonthModel {
  readonly id: string;
  readonly label: string;
  readonly weeks: readonly (readonly CalendarDayCell[])[];
  readonly weekdayHeaders: readonly { readonly id: string; readonly label: string }[];
}

function getDayRangeState(
  cell: CalendarDayCell,
  bounds: RangeBounds | null,
): RangeCalendarDayState {
  if (!bounds) {
    return {
      isStart: false,
      isEnd: false,
      isSingle: false,
      isInRange: false,
      isPreview: false,
      isSelected: false,
    };
  }

  const dayInt = toDateInt(cell.date);
  const isSingle = bounds.startInt === bounds.endInt && dayInt === bounds.startInt;
  const isStart = !isSingle && dayInt === bounds.startInt;
  const isEnd = !isSingle && dayInt === bounds.endInt;
  const isBetween = dayInt > bounds.startInt && dayInt < bounds.endInt;
  const isSelected = isSingle || isStart || isEnd;

  return {
    isStart,
    isEnd,
    isSingle,
    isInRange: !bounds.isPreview && isBetween,
    isPreview: bounds.isPreview && isBetween,
    isSelected,
  };
}

function RangeDayButton({
  cell,
  state,
  isTabStop,
  cellClassName,
  showOutsideDays,
  isCurrentMonth,
  renderDay,
  onSelectDay,
  onHoverDay,
  onKeyDown,
}: Readonly<{
  readonly cell: CalendarDayCell;
  readonly state: RangeCalendarDayState;
  readonly isTabStop: boolean;
  readonly cellClassName: string;
  readonly showOutsideDays: boolean;
  readonly isCurrentMonth: boolean;
  readonly renderDay?: NonNullable<RangeCalendarProps['renderDay']>;
  readonly onSelectDay: (date: CalendarDate) => void;
  readonly onHoverDay: (date: CalendarDate) => void;
  readonly onKeyDown: (event: KeyboardEvent<HTMLButtonElement>, date: CalendarDate) => void;
}>): ReactElement {
  if (!showOutsideDays && !isCurrentMonth) {
    return <td className="px-0 py-0.5" />;
  }

  return (
    <td className="px-0 py-0.5 text-center align-middle">
      <button
        aria-current={cell.isToday ? 'date' : undefined}
        aria-label={cell.key}
        aria-pressed={state.isSelected || undefined}
        className={cellClassName}
        data-disabled={cell.isDisabled || undefined}
        data-in-range={state.isInRange || undefined}
        data-outside={!isCurrentMonth || undefined}
        data-preview={state.isPreview || undefined}
        data-range-end={state.isEnd || undefined}
        data-range-single={state.isSingle || undefined}
        data-range-start={state.isStart || undefined}
        data-selected={state.isSelected || undefined}
        data-slot="range-calendar-cell"
        data-today={cell.isToday || undefined}
        data-weekend={cell.isWeekend || undefined}
        disabled={cell.isDisabled}
        tabIndex={isTabStop ? 0 : -1}
        type="button"
        onClick={() => onSelectDay(cell.date)}
        onFocus={() => onHoverDay(cell.date)}
        onKeyDown={(event) => onKeyDown(event, cell.date)}
        onMouseEnter={() => onHoverDay(cell.date)}
      >
        {renderDay ? renderDay(cell, state) : cell.day}
      </button>
    </td>
  );
}

function RangeCalendarMonthInner({
  month,
  showMonthTitle,
  bounds,
  tabStopKey,
  locale,
  firstDayOfWeek,
  showOutsideDays,
  styles,
  classNames,
  slotProps,
  renderDay,
  onSelectDay,
  onFocusDay,
  onHoverDay,
}: Readonly<{
  readonly month: RangeMonthModel;
  readonly showMonthTitle: boolean;
  readonly bounds: RangeBounds | null;
  readonly tabStopKey?: string;
  readonly locale?: string;
  readonly firstDayOfWeek?: RangeCalendarProps['firstDayOfWeek'];
  readonly showOutsideDays: boolean;
  readonly styles: RangeCalendarReturnType;
  readonly classNames?: RangeCalendarClassNames;
  readonly slotProps?: RangeCalendarSlotProps;
  readonly renderDay?: NonNullable<RangeCalendarProps['renderDay']>;
  readonly onSelectDay: (date: CalendarDate) => void;
  readonly onFocusDay: (date: CalendarDate) => void;
  readonly onHoverDay: (date: CalendarDate) => void;
}>): ReactElement {
  const cellClassName = cn(styles.cell(), classNames?.cell);
  const handleCellKeyDown = (event: KeyboardEvent<HTMLButtonElement>, date: CalendarDate): void => {
    const isRtl = event.currentTarget.closest('[dir="rtl"]') !== null;
    const next = getNextCalendarGridDate(event.key, date, {
      shiftKey: event.shiftKey,
      isRtl,
      locale,
      firstDayOfWeek,
    });

    if (next) {
      event.preventDefault();
      onFocusDay(next);
    }
  };

  return (
    <div className={cn(styles.month(), classNames?.month)} data-slot="range-calendar-month">
      {showMonthTitle ? (
        <span className={cn(styles.monthTitle(), classNames?.monthTitle)}>{month.label}</span>
      ) : null}

      <table
        aria-label={month.label}
        data-slot="range-calendar-grid"
        role="grid"
        {...(slotProps?.grid as object)}
        className={cn(
          'w-full table-fixed border-collapse',
          classNames?.grid,
          slotProps?.grid?.className,
        )}
      >
        <thead aria-hidden="true">
          <tr className={classNames?.weekdays}>
            {month.weekdayHeaders.map((header) => (
              <th key={header.id} className="px-0 py-0.5 text-center align-middle" scope="col">
                <span className={cn(styles.weekday(), classNames?.weekday)}>{header.label}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {month.weeks.map((week) => (
            <tr key={week[0]?.key}>
              {week.map((cell) => {
                const state = getDayRangeState(cell, bounds);

                return (
                  <RangeDayButton
                    key={cell.key}
                    cell={cell}
                    cellClassName={cellClassName}
                    isCurrentMonth={cell.isCurrentMonth}
                    isTabStop={cell.key === tabStopKey}
                    renderDay={renderDay}
                    showOutsideDays={showOutsideDays}
                    state={state}
                    onHoverDay={onHoverDay}
                    onKeyDown={handleCellKeyDown}
                    onSelectDay={onSelectDay}
                  />
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const RangeCalendarMonth = memo(RangeCalendarMonthInner);
RangeCalendarMonth.displayName = 'IdeasUI.RangeCalendarMonth';
