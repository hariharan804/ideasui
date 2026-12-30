'use client';

import type { TimeClockValue } from '@ideasui/react';

import { useState } from 'react';
import { Chip, formatClockTime, TimeClock } from '@ideasui/react';

const INITIAL_TIME: TimeClockValue = { hour: 9, minute: 30, second: 0 };

export function Default() {
  const [time, setTime] = useState<TimeClockValue>(INITIAL_TIME);

  return (
    <div className="flex flex-col items-center gap-4">
      <TimeClock showNowButton value={time} onChange={setTime} />
      <div className="flex items-center gap-2 text-sm">
        <span className="text-content-muted">Selected:</span>
        <Chip color="primary" size="sm" variant="soft">
          {formatClockTime(time, 12)}
        </Chip>
      </div>
    </div>
  );
}
