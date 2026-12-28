'use client';

import { Calendar } from '@ideasui/react';

export function WeekNumbers() {
  return (
    <div className="flex flex-col items-center">
      <Calendar
        showWeekNumbers
        aria-label="Calendar with ISO week numbers"
        defaultFocusedDate="2026-12-15"
        defaultValue="2026-12-15"
        firstDayOfWeek="mon"
        showOutsideDays={false}
      />
    </div>
  );
}
