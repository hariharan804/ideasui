import type { DatePickerClassNames, DatePickerMode, DatePickerProps } from './date-picker.types';
import type {
  CalendarDate,
  CalendarDayCell,
  CalendarMonthItem,
  CalendarView,
  CalendarYearItem,
} from '@ideasui/date-core';
import type { datePicker } from '@ideasui/theme/recipes';
import type { ReactElement, ReactNode } from 'react';

import { memo, useCallback, useMemo, useState } from 'react';
import { isSameDay } from '@ideasui/date-core';
import { cn } from '@ideasui/utils';

import { CHEVRON_LEFT_ICON, CHEVRON_RIGHT_ICON, CLEAR_ICON } from './date-picker-icons';
import { DAY_NUMBERS, formatHeaderLabel } from './date-picker-utils';

interface CalendarPanelProps {
  readonly styles: ReturnType<typeof datePicker>;
  readonly classNames?: DatePickerClassNames;
  readonly calendarSlotProps?: NonNullable<DatePickerProps['slotProps']>['calendar'];
  readonly footerSlotProps?: NonNullable<DatePickerProps['slotProps']>['footer'];
  readonly pickerMode: DatePickerMode;
  readonly view: CalendarView;
  readonly focusedDate: CalendarDate;
  readonly selectedDate: CalendarDate | null;
  readonly monthLabel: string;
  readonly weekdays: readonly string[];
  readonly weeks: readonly (readonly CalendarDayCell[])[];
  readonly months: readonly CalendarMonthItem[];
  readonly years: readonly CalendarYearItem[];
  readonly showTodayButton: boolean;
  readonly renderDay?: NonNullable<DatePickerProps['renderDay']>;
  readonly getDayTooltip?: NonNullable<DatePickerProps['getDayTooltip']>;
  readonly onPrev: () => void;
  readonly onNext: () => void;
  readonly onToggleView: () => void;
  readonly onSelectDay: (date: CalendarDate) => void;
  readonly onSelectDayNumber: (day: number) => void;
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

function CalendarDayButton({
  cell,
  isSelected,
  cellClassName,
  renderDay,
  onSelectDay,
  onPreviewDay,
}: Readonly<{
  readonly cell: CalendarDayCell;
  readonly isSelected: boolean;
  readonly cellClassName: string;
  readonly renderDay?: NonNullable<DatePickerProps['renderDay']>;
  readonly onSelectDay: (date: CalendarDate) => void;
  readonly onPreviewDay?: (cell: CalendarDayCell) => void;
}>): ReactElement {
  return (
    <td className="p-0.5 text-center align-middle">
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
        onClick={() => {
          onPreviewDay?.(cell);
          onSelectDay(cell.date);
        }}
        onFocus={onPreviewDay ? () => onPreviewDay(cell) : undefined}
        onMouseEnter={onPreviewDay ? () => onPreviewDay(cell) : undefined}
      >
        {renderDay ? renderDay(cell, { isSelected }) : cell.day}
      </button>
    </td>
  );
}

function DatePickerDayTooltipBar({
  content,
  styles,
  className,
  onDismiss,
}: Readonly<{
  readonly content: ReactNode;
  readonly styles: ReturnType<typeof datePicker>;
  readonly className?: string;
  readonly onDismiss: () => void;
}>): ReactElement {
  return (
    <div
      aria-live="polite"
      className={cn(styles.dayTooltip(), className)}
      data-empty={!content || undefined}
      data-slot="date-picker-day-tooltip"
      role="status"
    >
      {content ? (
        <>
          <div className="min-w-0 flex-1">{content}</div>
          <button
            aria-label="Dismiss event details"
            className="text-content-muted hover:text-content-primary shrink-0 cursor-pointer rounded p-0.5"
            type="button"
            onClick={onDismiss}
          >
            {CLEAR_ICON}
          </button>
        </>
      ) : (
        <span className="text-content-muted text-[11px]">
          Hover or tap a highlighted date for details
        </span>
      )}
    </div>
  );
}

function getYearRangeLabel(years: readonly CalendarYearItem[], focusedDate: CalendarDate): string {
  if (years.length >= 11) {
    return `${years[1]?.year ?? focusedDate.year} – ${years[10]?.year ?? focusedDate.year}`;
  }

  return String(focusedDate.year);
}

function CalendarPanelHeader({
  showNav,
  canSwitchView,
  view,
  headerText,
  styles,
  classNames,
  onPrev,
  onNext,
  onToggleView,
}: Readonly<{
  readonly showNav: boolean;
  readonly canSwitchView: boolean;
  readonly view: CalendarView;
  readonly headerText: string;
  readonly styles: ReturnType<typeof datePicker>;
  readonly classNames?: DatePickerClassNames;
  readonly onPrev: () => void;
  readonly onNext: () => void;
  readonly onToggleView: () => void;
}>): ReactElement {
  return (
    <div className={cn(styles.calendarHeader(), classNames?.calendarHeader)}>
      {showNav ? (
        <button
          aria-label={view === 'day' ? 'Previous month' : 'Previous range'}
          className={cn(styles.navButton(), classNames?.navButton)}
          type="button"
          onClick={onPrev}
        >
          {CHEVRON_LEFT_ICON}
        </button>
      ) : (
        <span className="size-6" />
      )}
      <button
        className={cn(styles.headerTitle(), classNames?.headerTitle)}
        disabled={!canSwitchView}
        type="button"
        onClick={onToggleView}
      >
        {headerText}
      </button>
      {showNav ? (
        <button
          aria-label={view === 'day' ? 'Next month' : 'Next range'}
          className={cn(styles.navButton(), classNames?.navButton)}
          type="button"
          onClick={onNext}
        >
          {CHEVRON_RIGHT_ICON}
        </button>
      ) : (
        <span className="size-6" />
      )}
    </div>
  );
}

function DayOnlyGrid({
  selectedDate,
  styles,
  cellClassName,
  onSelectDayNumber,
}: Readonly<{
  readonly selectedDate: CalendarDate | null;
  readonly styles: ReturnType<typeof datePicker>;
  readonly cellClassName: string;
  readonly onSelectDayNumber: (day: number) => void;
}>): ReactElement {
  return (
    <fieldset aria-label="Select day of month" className={cn('m-0 border-0 p-0', styles.dayGrid())}>
      {DAY_NUMBERS.map((day) => {
        const isSelected = selectedDate?.day === day;

        return (
          <button
            key={day}
            aria-pressed={isSelected}
            className={cellClassName}
            data-selected={isSelected || undefined}
            type="button"
            onClick={() => onSelectDayNumber(day)}
          >
            {day}
          </button>
        );
      })}
    </fieldset>
  );
}

function MonthGrid({
  months,
  pickerMode,
  focusedDate,
  selectedDate,
  styles,
  onSelectMonth,
}: Readonly<{
  readonly months: readonly CalendarMonthItem[];
  readonly pickerMode: DatePickerMode;
  readonly focusedDate: CalendarDate;
  readonly selectedDate: CalendarDate | null;
  readonly styles: ReturnType<typeof datePicker>;
  readonly onSelectMonth: (month: number) => void;
}>): ReactElement {
  return (
    <div className={styles.monthGrid()}>
      {months.map((item) => {
        const isSelected =
          pickerMode === 'month'
            ? selectedDate?.month === item.month
            : selectedDate?.year === focusedDate.year && selectedDate.month === item.month;

        return (
          <button
            key={item.month}
            aria-pressed={isSelected}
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
  );
}

function YearGrid({
  years,
  selectedDate,
  styles,
  onSelectYear,
}: Readonly<{
  readonly years: readonly CalendarYearItem[];
  readonly selectedDate: CalendarDate | null;
  readonly styles: ReturnType<typeof datePicker>;
  readonly onSelectYear: (year: number) => void;
}>): ReactElement {
  return (
    <div className={styles.monthGrid()}>
      {years.map((item) => {
        const isSelected = selectedDate?.year === item.year;

        return (
          <button
            key={item.year}
            aria-pressed={isSelected}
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
  );
}

function useDayPreview(getDayTooltip: DatePickerProps['getDayTooltip']): {
  readonly previewed: { readonly key: string; readonly content: ReactNode } | null;
  readonly handlePreviewDay: (cell: CalendarDayCell) => void;
  readonly handleClearPreview: () => void;
} {
  const [previewed, setPreviewed] = useState<{
    readonly key: string;
    readonly content: ReactNode;
  } | null>(null);

  const handlePreviewDay = useCallback(
    (cell: CalendarDayCell) => {
      if (!getDayTooltip) {
        return;
      }
      const nextContent = getDayTooltip(cell);

      setPreviewed((prev) => {
        if (!nextContent) {
          return prev === null ? prev : null;
        }

        return prev?.key === cell.key ? prev : { key: cell.key, content: nextContent };
      });
    },
    [getDayTooltip],
  );
  const handleClearPreview = useCallback(() => {
    setPreviewed((prev) => (prev === null ? prev : null));
  }, []);

  return { previewed, handlePreviewDay, handleClearPreview };
}

export const DatePickerCalendarPanel = memo(function DatePickerCalendarPanel({
  styles,
  classNames,
  calendarSlotProps,
  footerSlotProps,
  pickerMode,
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
  getDayTooltip,
  onPrev,
  onNext,
  onToggleView,
  onSelectDay,
  onSelectDayNumber,
  onSelectMonth,
  onSelectYear,
  onToday,
}: Readonly<CalendarPanelProps>): ReactElement {
  const { previewed, handlePreviewDay, handleClearPreview } = useDayPreview(getDayTooltip);
  const cellClassName = cn(styles.cell(), classNames?.cell);
  const weekdayHeaders = useMemo(() => getWeekdayHeaders(weekdays, weeks), [weekdays, weeks]);

  const canSwitchView = pickerMode !== 'day' && pickerMode !== 'month' && pickerMode !== 'year';
  const showNav = pickerMode !== 'day' && pickerMode !== 'month';
  const yearRange = getYearRangeLabel(years, focusedDate);
  const headerText = formatHeaderLabel(view, pickerMode, monthLabel, focusedDate, yearRange);

  return (
    <div
      data-slot="date-picker-calendar"
      {...calendarSlotProps}
      className={cn(styles.calendar(), classNames?.calendar, calendarSlotProps?.className)}
    >
      <CalendarPanelHeader
        canSwitchView={canSwitchView}
        classNames={classNames}
        headerText={headerText}
        showNav={showNav}
        styles={styles}
        view={view}
        onNext={onNext}
        onPrev={onPrev}
        onToggleView={onToggleView}
      />

      {pickerMode === 'day' && (
        <DayOnlyGrid
          cellClassName={cellClassName}
          selectedDate={selectedDate}
          styles={styles}
          onSelectDayNumber={onSelectDayNumber}
        />
      )}

      {pickerMode !== 'day' && view === 'day' && (
        <>
          <div onMouseLeave={getDayTooltip ? handleClearPreview : undefined}>
            <table aria-label={monthLabel} className="border-collapse" role="grid">
              <thead aria-hidden="true">
                <tr>
                  {weekdayHeaders.map((header) => (
                    <th key={header.id} className="p-0.5 text-center align-middle" scope="col">
                      <span className={styles.weekday()}>{header.label}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {weeks.map((week) => (
                  <tr key={week[0]?.key}>
                    {week.map((cell) => (
                      <CalendarDayButton
                        key={cell.key}
                        cell={cell}
                        cellClassName={cn(cellClassName, 'mx-auto')}
                        isSelected={selectedDate ? isSameDay(selectedDate, cell.date) : false}
                        renderDay={renderDay}
                        onPreviewDay={getDayTooltip ? handlePreviewDay : undefined}
                        onSelectDay={onSelectDay}
                      />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {getDayTooltip ? (
            <DatePickerDayTooltipBar
              className={classNames?.dayTooltip}
              content={previewed?.content ?? null}
              styles={styles}
              onDismiss={handleClearPreview}
            />
          ) : null}
        </>
      )}

      {pickerMode !== 'day' && view === 'month' && (
        <MonthGrid
          focusedDate={focusedDate}
          months={months}
          pickerMode={pickerMode}
          selectedDate={selectedDate}
          styles={styles}
          onSelectMonth={onSelectMonth}
        />
      )}

      {pickerMode !== 'day' && view === 'year' && (
        <YearGrid
          selectedDate={selectedDate}
          styles={styles}
          years={years}
          onSelectYear={onSelectYear}
        />
      )}

      {showTodayButton && pickerMode === 'date' ? (
        <div
          data-slot="date-picker-footer"
          {...footerSlotProps}
          className={cn(styles.footer(), classNames?.footer, footerSlotProps?.className)}
        >
          <button className={styles.todayButton()} type="button" onClick={onToday}>
            Today
          </button>
        </div>
      ) : null}
    </div>
  );
});

DatePickerCalendarPanel.displayName = 'IdeasUI.DatePickerCalendarPanel';
