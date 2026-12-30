'use client';

import { useState } from 'react';
import { type CalendarDate, Chip, DatePicker, Divider, fromISODate } from '@ideasui/react';

interface DayEvent {
  readonly title: string;
  readonly time: string;
  readonly tone: 'primary' | 'success' | 'warning';
}

const EVENTS_BY_DAY: Readonly<Record<number, readonly DayEvent[]>> = {
  5: [{ title: 'Design critique', time: '10:30 AM', tone: 'primary' }],
  12: [
    { title: 'Q4 release cut', time: '02:00 PM', tone: 'success' },
    { title: 'QA sign-off', time: '04:30 PM', tone: 'warning' },
  ],
  18: [{ title: 'Customer advisory call', time: '11:00 AM', tone: 'primary' }],
  24: [{ title: 'Holiday freeze begins', time: 'All day', tone: 'warning' }],
};

function renderEventTooltip(cell: {
  readonly key: string;
  readonly date: { readonly month: number; readonly day: number };
}) {
  const events = cell.date.month === 12 ? EVENTS_BY_DAY[cell.date.day] : undefined;

  if (!events || events.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-content-primary font-semibold">{cell.key}</span>
      <span className="text-content-secondary">
        {events.map((ev) => `${ev.title} (${ev.time})`).join(' · ')}
      </span>
    </div>
  );
}

function renderEventDay(
  cell: { readonly isCurrentMonth: boolean; readonly day: number },
  state: { readonly isSelected: boolean },
) {
  const hasEvent = cell.isCurrentMonth && Boolean(EVENTS_BY_DAY[cell.day]);

  return (
    <>
      <span>{cell.day}</span>
      {hasEvent ? (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-1 size-1 rounded-full ${state.isSelected ? 'bg-on-primary' : 'bg-primary'}`}
        />
      ) : null}
    </>
  );
}

export function CustomDay() {
  const [selected, setSelected] = useState<CalendarDate | null>(() => fromISODate('2026-12-12'));
  const dayEvents = selected?.month === 12 ? (EVENTS_BY_DAY[selected.day] ?? []) : [];

  return (
    <div className="border-border-base bg-surface flex w-full max-w-md flex-col gap-4 rounded-2xl border p-5 shadow-xs">
      <DatePicker
        description="Hover on desktop or tap on mobile to view event titles inside the calendar."
        getDayTooltip={renderEventTooltip}
        label="Team calendar"
        renderDay={renderEventDay}
        shouldCloseOnSelect={false}
        value={selected}
        onChange={setSelected}
      />

      <Divider />

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-content-secondary text-xs font-medium">
            {selected ? `Agenda for ${selected.toString()}` : 'Select a date'}
          </span>
          <Chip color={dayEvents.length > 0 ? 'primary' : 'neutral'} size="sm" variant="soft">
            {dayEvents.length} {dayEvents.length === 1 ? 'event' : 'events'}
          </Chip>
        </div>
        {dayEvents.length > 0 ? (
          <div className="flex flex-col gap-2">
            {dayEvents.map((event) => (
              <div
                key={event.title}
                className="border-border-base bg-surface-subtle/50 flex items-center justify-between rounded-xl border px-3 py-2"
              >
                <span className="text-content-primary text-xs font-medium">{event.title}</span>
                <Chip color={event.tone} size="sm" variant="soft">
                  {event.time}
                </Chip>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-content-muted text-xs">No scheduled events on this date.</p>
        )}
      </div>
    </div>
  );
}
