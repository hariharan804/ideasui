'use client';

import type { CalendarEvent, ChipColor } from '@ideasui/react';

import { useState } from 'react';
import { Calendar, Chip } from '@ideasui/react';

const EVENT_CHIP_COLOR: Readonly<Record<NonNullable<CalendarEvent['color']>, ChipColor>> = {
  primary: 'primary',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
  info: 'primary',
};

const TEAM_EVENTS: readonly CalendarEvent[] = [
  { id: 'e1', date: '2026-12-08', title: 'Sprint planning', color: 'primary', meta: '10:00 AM' },
  { id: 'e2', date: '2026-12-12', title: 'Design review', color: 'info', meta: '2:00 PM' },
  { id: 'e3', date: '2026-12-12', title: 'API freeze', color: 'warning', meta: '5:00 PM' },
  { id: 'e4', date: '2026-12-18', title: 'Release cut', color: 'success', meta: '3:00 PM' },
  { id: 'e5', date: '2026-12-24', title: 'Security audit', color: 'danger', meta: 'All day' },
];

export function Events() {
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const chipColor: ChipColor = selectedEvent?.color
    ? EVENT_CHIP_COLOR[selectedEvent.color]
    : 'neutral';
  let eventLabel = 'Select an event pill';

  if (selectedEvent) {
    eventLabel = selectedEvent.meta
      ? `${selectedEvent.title} · ${selectedEvent.meta}`
      : selectedEvent.title;
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <Calendar
        aria-label="Team schedule calendar"
        defaultFocusedDate="2026-12-12"
        defaultValue="2026-12-12"
        events={TEAM_EVENTS}
        onEventClick={setSelectedEvent}
      />
      <div className="flex items-center gap-2 text-sm">
        <span className="text-content-muted">Last clicked event:</span>
        <Chip color={chipColor} size="sm" variant="soft">
          {eventLabel}
        </Chip>
      </div>
    </div>
  );
}
