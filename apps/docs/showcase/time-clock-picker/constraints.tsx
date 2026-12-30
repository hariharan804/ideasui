'use client';

import { TimeClockPicker } from '@ideasui/react';

export function Constraints() {
  return (
    <div className="mx-auto w-full max-w-xs">
      <TimeClockPicker
        defaultValue="10:00"
        description="Restricted to business hours (09:00 – 18:00)."
        hourCycle={24}
        label="Check-in time"
        maxTime="18:00"
        minTime="09:00"
      />
    </div>
  );
}
