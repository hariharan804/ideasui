'use client';

import type { TimeClockValue } from '@ideasui/react';

import { useState } from 'react';
import { Chip, formatClockTime, TimeClockPicker } from '@ideasui/react';

export function TwentyFourHour() {
  const [time, setTime] = useState<TimeClockValue | null>({ hour: 16, minute: 45, second: 0 });

  return (
    <div className="mx-auto flex w-full max-w-xs flex-col gap-3">
      <TimeClockPicker
        description="Dual concentric ring (00–11 inner, 12–23 outer)."
        hourCycle={24}
        label="Shift start (24h)"
        value={time}
        onChange={setTime}
      />
      <div className="flex items-center gap-2 text-xs">
        <span className="text-content-muted">24h value:</span>
        <Chip color="primary" size="sm" variant="soft">
          {time ? formatClockTime(time, 24) : 'None'}
        </Chip>
      </div>
    </div>
  );
}
