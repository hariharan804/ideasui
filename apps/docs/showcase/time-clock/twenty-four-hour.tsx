'use client';

import type { TimeClockValue } from '@ideasui/react';

import { useState } from 'react';
import { Chip, formatClockTime, TimeClock } from '@ideasui/react';

export function TwentyFourHour() {
  const [time, setTime] = useState<TimeClockValue>({ hour: 16, minute: 45, second: 0 });

  return (
    <div className="flex flex-col items-center gap-4">
      <TimeClock hourCycle={24} value={time} onChange={setTime} />
      <div className="flex items-center gap-2 text-sm">
        <span className="text-content-muted">24-hour value:</span>
        <Chip color="primary" size="sm" variant="soft">
          {formatClockTime(time, 24)}
        </Chip>
      </div>
    </div>
  );
}
