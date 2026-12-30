'use client';

import type { TimeClockValue } from '@ideasui/react';

import { useState } from 'react';
import { Chip, formatClockTime, TimeClockPicker } from '@ideasui/react';

const INITIAL_TIME: TimeClockValue = { hour: 9, minute: 30, second: 0 };

export function Default() {
  const [time, setTime] = useState<TimeClockValue | null>(INITIAL_TIME);

  return (
    <div className="mx-auto flex w-full max-w-xs flex-col gap-3">
      <TimeClockPicker
        showNowButton
        description="Click the field to open the analog clock popover."
        label="Alarm time"
        value={time}
        onChange={setTime}
      />
      <div className="flex items-center gap-2 text-xs">
        <span className="text-content-muted">Selected:</span>
        <Chip color="primary" size="sm" variant="soft">
          {time ? formatClockTime(time, 12) : 'None'}
        </Chip>
      </div>
    </div>
  );
}
