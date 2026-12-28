import type { DatePickerClassNames, DatePickerProps } from './date-picker.types';
import type {
  CalendarDate,
  CalendarDayCell,
  CalendarMonthItem,
  CalendarView,
  CalendarYearItem,
} from '@ideasui/date-core';
import type { datePicker } from '@ideasui/theme/recipes';
import type { ReactElement } from 'react';

import { memo } from 'react';
import { isSameDay } from '@ideasui/date-core';
import { cn } from '@ideasui/utils';

import { CHEVRON_LEFT_ICON, CHEVRON_RIGHT_ICON } from './date-picker-icons';

interface CalendarPanelProps {
  readonly styles: ReturnType<typeof datePicker>;
  readonly classNames?: DatePickerClassNames;
  readonly calendarSlotProps?: NonNullable<DatePickerProps['slotProps']>['calendar'];
  readonly view: CalendarView;
  readonly focusedDate: CalendarDate;
  readonly selectedDate: CalendarDate | null;
  readonly monthLabel: string;
  readonly weekdays: readonly string[];
  readonly weeks: readonly (readonly CalendarDayCell[])[];
  readonly months: readonly CalendarMonthItem[];
  readonly years: readonly CalendarYearItem[];
  readonly showTodayButton: boolean;
  readonly renderDay?: DatePickerProps['renderDay'];
  readonly onPrev: () => void;
  readonly onNext: () => void;
  readonly onToggleView: () => void;
  readonly onSelectDay: (date: CalendarDate) => void;
  readonly onSelectMonth: (month: number) => void;
  readonly onSelectYear: (year: number) => void;
  readonly onToday: () => void;
}

function getWeekdayHeaders(
  weekdays: readonly string[],
  weeks: readonly (readonly CalendarDayCell[])[],
): readonly { readonly id: string; readonly label: string }[] {
  const firstWeek = weeks[0];

  return weekdays.map((label, offset) => ({
    id: firstWeek?.[offset]?.key ?? label,
    label,
  }));
}

function getHeaderText(
  view: CalendarView,
  monthLabel: string,
  focusedDate: CalendarDate,
  years: readonly CalendarYearItem[],
): string {
  if (view === 'month') {
    return String(focusedDate.year);
  }
  if (view === 'year' && years.length >= 11) {
    return `${years[1]?.year ?? focusedDate.year} – ${years[10]?.year ?? focusedDate.year}`;
  }

  return monthLabel;
}

const CalendarDayButton = memo(function CalendarDayButton({
  cell,
  isSelected,
  cellClassName,
  renderDay,
  onSelectDay,
}: Readonly<{
  readonly cell: CalendarDayCell;
  readonly isSelected: boolean;
  readonly cellClassName: string;
  readonly renderDay?: DatePickerProps['renderDay'];
  readonly onSelectDay: (date: CalendarDate) => void;
}>): ReactElement {
  return (
    <div role="gridcell">
      <button
        aria-current={cell.isToday ? 'date' : undefined}
        aria-label={cell.key}
        aria-pressed={isSelected}
        className={cellClassName}
        data-disabled={cell.isDisabled || undefined}
        data-outside={!cell.isCurrentMonth || undefined}
        data-selected={isSelected || undefined}
        data-slot="date-picker-cell"
        data-today={cell.isToday || undefined}
        data-weekend={cell.isWeekend || undefined}
        disabled={cell.isDisabled}
        type="button"
        onClick={() => onSelectDay(cell.date)}
      >
        {renderDay ? renderDay(cell, { isSelected }) : cell.day}
      </button>
    </div>
  );
});

CalendarDayButton.displayName = 'IdeasUI.CalendarDayButton';

export const DatePickerCalendarPanel = memo(function DatePickerCalendarPanel({
  styles,
  classNames,
  calendarSlotProps,
  view,
  focusedDate,
  selectedDate,
  monthLabel,
  weekdays,
  weeks,
  months,
  years,
  showTodayButton,
  renderDay,
  onPrev,
  onNext,
  onToggleView,
  onSelectDay,
  onSelectMonth,
  onSelectYear,
  onToday,
}: Readonly<CalendarPanelProps>): ReactElement {
  const cellClassName = cn(styles.cell(), classNames?.cell);

  return (
    <div
      data-slot="date-picker-calendar"
      {...calendarSlotProps}
      className={cn(styles.calendar(), classNames?.calendar, calendarSlotProps?.className)}
    >
      <div className={styles.calendarHeader()}>
        <button
          aria-label={view === 'day' ? 'Previous month' : 'Previous range'}
          className={styles.navButton()}
          type="button"
          onClick={onPrev}
        >
          {CHEVRON_LEFT_ICON}
        </button>
        <button className={styles.headerTitle()} type="button" onClick={onToggleView}>
          {getHeaderText(view, monthLabel, focusedDate, years)}
        </button>
        <button
          aria-label={view === 'day' ? 'Next month' : 'Next range'}
          className={styles.navButton()}
          type="button"
          onClick={onNext}
        >
          {CHEVRON_RIGHT_ICON}
        </button>
      </div>

      {view === 'day' && (
        <>
          <div aria-hidden="true" className={styles.weekdays()}>
            {getWeekdayHeaders(weekdays, weeks).map((header) => (
              <span key={header.id} className={styles.weekday()}>
                {header.label}
              </span>
            ))}
          </div>
          <div aria-label={monthLabel} className={styles.grid()} role="grid">
            {weeks.map((week) => (
              <div key={week[0]?.key} className="contents" role="row">
                {week.map((cell) => (
                  <CalendarDayButton
                    key={cell.key}
                    cell={cell}
                    cellClassName={cellClassName}
                    isSelected={selectedDate ? isSameDay(selectedDate, cell.date) : false}
                    renderDay={renderDay}
                    onSelectDay={onSelectDay}
                  />
                ))}
              </div>
            ))}
          </div>
        </>
      )}

      {view === 'month' && (
        <div className={styles.monthGrid()}>
          {months.map((item) => {
            const isSelected =
              selectedDate?.year === focusedDate.year && selectedDate.month === item.month;

            return (
              <button
                key={item.month}
                className={styles.monthCell()}
                data-current={item.isCurrentMonth || undefined}
                data-disabled={item.isDisabled || undefined}
                data-selected={isSelected || undefined}
                disabled={item.isDisabled}
                type="button"
                onClick={() => onSelectMonth(item.month)}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}

      {view === 'year' && (
        <div className={styles.monthGrid()}>
          {years.map((item) => {
            const isSelected = selectedDate?.year === item.year;

            return (
              <button
                key={item.year}
                className={styles.monthCell()}
                data-current={item.isCurrentYear || undefined}
                data-disabled={item.isDisabled || undefined}
                data-selected={isSelected || undefined}
                disabled={item.isDisabled}
                type="button"
                onClick={() => onSelectYear(item.year)}
              >
                {item.year}
              </button>
            );
          })}
        </div>
      )}

      {showTodayButton ? (
        <div className={cn(styles.footer(), classNames?.footer)}>
          <button className={styles.todayButton()} type="button" onClick={onToday}>
            Today
          </button>
        </div>
      ) : null}
    </div>
  );
});

DatePickerCalendarPanel.displayName = 'IdeasUI.DatePickerCalendarPanel';
