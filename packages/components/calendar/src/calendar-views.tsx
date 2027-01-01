import type {
  CalendarClassNames,
  CalendarEvent,
  CalendarProps,
  CalendarSlotProps,
} from './calendar.types';
import type { CalendarPeriodItem } from './calendar-utils';
import type { CalendarDate, CalendarDayCell } from '@ideasui/date-core';
import type { calendar as calendarRecipe } from '@ideasui/theme/recipes';
import type { KeyboardEvent, ReactElement, ReactNode } from 'react';

import { getNextCalendarGridDate, isSameDay } from '@ideasui/date-core';
import { cn } from '@ideasui/utils';

import { CLEAR_ICON } from './calendar-icons';
import { EMPTY_EVENTS, EVENT_DOT_COLORS, getISOWeekNumber } from './calendar-utils';

function CalendarEventDots({
  events,
  isSelected,
}: Readonly<{
  readonly events: readonly CalendarEvent[];
  readonly isSelected: boolean;
}>): ReactElement | null {
  if (events.length === 0) {
    return null;
  }

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-1 flex items-center gap-0.5"
    >
      {events.slice(0, 3).map((ev) => (
        <span
          key={ev.id}
          className={cn(
            'size-1 rounded-full',
            isSelected ? 'bg-on-primary' : EVENT_DOT_COLORS[ev.color ?? 'primary'],
          )}
        />
      ))}
    </span>
  );
}

function CalendarDayButton({
  cell,
  isSelected,
  isTabStop,
  events,
  cellClassName,
  showOutsideDays,
  renderDay,
  onSelectDay,
  onPinDay,
  onPreviewDay,
  onKeyDown,
}: Readonly<{
  readonly cell: CalendarDayCell;
  readonly isSelected: boolean;
  readonly isTabStop: boolean;
  readonly events: readonly CalendarEvent[];
  readonly cellClassName: string;
  readonly showOutsideDays: boolean;
  readonly renderDay?: NonNullable<CalendarProps['renderDay']>;
  readonly onSelectDay: (date: CalendarDate) => void;
  readonly onPinDay?: (cell: CalendarDayCell, events: readonly CalendarEvent[]) => void;
  readonly onPreviewDay?: (cell: CalendarDayCell, events: readonly CalendarEvent[]) => void;
  readonly onKeyDown: (event: KeyboardEvent<HTMLButtonElement>, date: CalendarDate) => void;
}>): ReactElement {
  if (!showOutsideDays && !cell.isCurrentMonth) {
    return <td className="p-0.5" />;
  }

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
        data-slot="calendar-cell"
        data-today={cell.isToday || undefined}
        data-weekend={cell.isWeekend || undefined}
        disabled={cell.isDisabled}
        tabIndex={isTabStop ? 0 : -1}
        type="button"
        onClick={() => {
          onPinDay?.(cell, events);
          onSelectDay(cell.date);
        }}
        onFocus={onPreviewDay ? () => onPreviewDay(cell, events) : undefined}
        onKeyDown={(event) => onKeyDown(event, cell.date)}
        onMouseEnter={onPreviewDay ? () => onPreviewDay(cell, events) : undefined}
      >
        {renderDay ? (
          renderDay(cell, { isSelected, events })
        ) : (
          <>
            <span>{cell.day}</span>
            <CalendarEventDots events={events} isSelected={isSelected} />
          </>
        )}
      </button>
    </td>
  );
}

function resolveTabStopKey(
  weeks: readonly (readonly CalendarDayCell[])[],
  focusedKey: string | undefined,
  selectedDate: CalendarDate | null,
): string | undefined {
  const enabled = weeks.flat().filter((cell) => !cell.isDisabled);
  const focused = focusedKey ? enabled.find((cell) => cell.key === focusedKey) : undefined;

  if (focused) {
    return focused.key;
  }
  const selected = selectedDate
    ? enabled.find((cell) => isSameDay(selectedDate, cell.date))
    : undefined;

  return selected?.key ?? enabled.find((cell) => cell.isCurrentMonth)?.key;
}

export function CalendarDaysGrid({
  label,
  weeks,
  weekdayHeaders,
  eventsMap,
  selectedDate,
  focusedKey,
  locale,
  firstDayOfWeek,
  showOutsideDays,
  showWeekNumbers,
  styles,
  classNames,
  slotProps,
  renderDay,
  hasPreview,
  onSelectDay,
  onFocusDay,
  onPinDay,
  onPreviewDay,
}: Readonly<{
  readonly label: string;
  readonly weeks: readonly (readonly CalendarDayCell[])[];
  readonly weekdayHeaders: readonly { readonly id: string; readonly label: string }[];
  readonly eventsMap: ReadonlyMap<string, readonly CalendarEvent[]>;
  readonly selectedDate: CalendarDate | null;
  readonly focusedKey?: string;
  readonly locale?: string;
  readonly firstDayOfWeek?: CalendarProps['firstDayOfWeek'];
  readonly showOutsideDays: boolean;
  readonly showWeekNumbers: boolean;
  readonly styles: ReturnType<typeof calendarRecipe>;
  readonly classNames?: CalendarClassNames;
  readonly slotProps?: CalendarSlotProps;
  readonly renderDay?: NonNullable<CalendarProps['renderDay']>;
  readonly hasPreview: boolean;
  readonly onSelectDay: (date: CalendarDate) => void;
  readonly onFocusDay: (date: CalendarDate) => void;
  readonly onPinDay: (cell: CalendarDayCell, events: readonly CalendarEvent[]) => void;
  readonly onPreviewDay: (cell: CalendarDayCell, events: readonly CalendarEvent[]) => void;
}>): ReactElement {
  const cellClassName = cn(styles.cell(), 'mx-auto', classNames?.cell);
  const tabStopKey = resolveTabStopKey(weeks, focusedKey, selectedDate);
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
    <table
      aria-label={label}
      data-slot="calendar-grid"
      role="grid"
      {...(slotProps?.grid as object)}
      className={cn('border-collapse', classNames?.grid, slotProps?.grid?.className)}
    >
      <thead aria-hidden="true">
        <tr className={classNames?.weekdays}>
          {showWeekNumbers ? (
            <th className="w-8 p-0.5 text-center align-middle" scope="col">
              <span className={cn(styles.weekNumber(), 'mx-auto', classNames?.weekNumber)}>W</span>
            </th>
          ) : null}
          {weekdayHeaders.map((header) => (
            <th key={header.id} className="p-0.5 text-center align-middle" scope="col">
              <span className={cn(styles.weekday(), classNames?.weekday)}>{header.label}</span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {weeks.map((week) => {
          const firstDay = week[0];

          return (
            <tr key={firstDay?.key}>
              {showWeekNumbers && firstDay ? (
                <th
                  aria-label={`Week ${getISOWeekNumber(firstDay.date)}`}
                  className="p-0.5 text-center align-middle"
                  scope="row"
                >
                  <span className={cn(styles.weekNumber(), 'mx-auto', classNames?.weekNumber)}>
                    {getISOWeekNumber(firstDay.date)}
                  </span>
                </th>
              ) : null}
              {week.map((cell) => (
                <CalendarDayButton
                  key={cell.key}
                  cell={cell}
                  cellClassName={cellClassName}
                  events={eventsMap.get(cell.key) ?? EMPTY_EVENTS}
                  isSelected={selectedDate ? isSameDay(selectedDate, cell.date) : false}
                  isTabStop={cell.key === tabStopKey}
                  renderDay={renderDay}
                  showOutsideDays={showOutsideDays}
                  onKeyDown={handleCellKeyDown}
                  onPinDay={hasPreview ? onPinDay : undefined}
                  onPreviewDay={hasPreview ? onPreviewDay : undefined}
                  onSelectDay={onSelectDay}
                />
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export function CalendarPeriodGrid({
  items,
  styles,
  classNames,
  onSelect,
}: Readonly<{
  readonly items: readonly CalendarPeriodItem[];
  readonly styles: ReturnType<typeof calendarRecipe>;
  readonly classNames?: CalendarClassNames;
  readonly onSelect: (value: number) => void;
}>): ReactElement {
  return (
    <div className={cn(styles.periodGrid(), classNames?.periodGrid)}>
      {items.map((item) => (
        <button
          key={item.key}
          aria-pressed={item.isSelected}
          className={cn(styles.periodCell(), classNames?.periodCell)}
          data-current={item.isCurrent || undefined}
          data-disabled={item.isDisabled || undefined}
          data-selected={item.isSelected || undefined}
          data-slot="calendar-period-cell"
          disabled={item.isDisabled}
          type="button"
          onClick={() => onSelect(item.key)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

function CalendarEventBarBody({
  content,
  events,
  cellKey,
  onEventClick,
}: Readonly<{
  readonly content: ReactNode;
  readonly events: readonly CalendarEvent[];
  readonly cellKey: string | null;
  readonly onEventClick?: NonNullable<CalendarProps['onEventClick']>;
}>): ReactElement {
  if (content) {
    return <div className="min-w-0 flex-1">{content}</div>;
  }

  if (events.length > 0) {
    return (
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        {cellKey ? <span className="text-content-primary font-semibold">{cellKey}</span> : null}
        <div className="flex flex-wrap gap-1.5">
          {events.map((ev) => (
            <button
              key={ev.id}
              className="text-content-secondary hover:text-primary inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium transition-colors"
              type="button"
              onClick={() => onEventClick?.(ev)}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'size-1.5 shrink-0 rounded-full',
                  EVENT_DOT_COLORS[ev.color ?? 'primary'],
                )}
              />
              <span className="truncate">
                {ev.title}
                {ev.meta ? ` (${ev.meta})` : ''}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <span className="text-content-muted text-[11px]">
      Hover or tap a highlighted date for event details
    </span>
  );
}

export function CalendarEventBar({
  content,
  events,
  cellKey,
  styles,
  className,
  slotProps,
  onEventClick,
  onDismiss,
}: Readonly<{
  readonly content: ReactNode;
  readonly events: readonly CalendarEvent[];
  readonly cellKey: string | null;
  readonly styles: ReturnType<typeof calendarRecipe>;
  readonly className?: string;
  readonly slotProps?: CalendarSlotProps['eventBar'];
  readonly onEventClick?: NonNullable<CalendarProps['onEventClick']>;
  readonly onDismiss: () => void;
}>): ReactElement {
  const hasContent = Boolean(content) || events.length > 0;

  return (
    <div
      aria-live="polite"
      data-empty={!hasContent || undefined}
      data-slot="calendar-event-bar"
      role="status"
      {...slotProps}
      className={cn(styles.eventBar(), className, slotProps?.className)}
    >
      <CalendarEventBarBody
        cellKey={cellKey}
        content={content}
        events={events}
        onEventClick={onEventClick}
      />

      {hasContent ? (
        <button
          aria-label="Dismiss event details"
          className="text-content-muted hover:text-content-primary shrink-0 cursor-pointer rounded p-0.5"
          type="button"
          onClick={onDismiss}
        >
          {CLEAR_ICON}
        </button>
      ) : null}
    </div>
  );
}
