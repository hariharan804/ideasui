'use client';

import type { TimeClockValue } from '@ideasui/react';

import { useState } from 'react';
import { Chip, formatClockTime, TimeClockPicker } from '@ideasui/react';

export function ApplyCancel() {
  const [time, setTime] = useState<TimeClockValue | null>({ hour: 8, minute: 30, second: 0 });

  return (
    <div className="mx-auto flex w-full max-w-xs flex-col gap-3">
      <TimeClockPicker
        showApplyButton
        showNowButton
        applyLabel="Save time"
        description="Commits only after pressing Save time."
        label="Reminder"
        value={time}
        onChange={setTime}
      />
      <div className="flex items-center gap-2 text-xs">
        <span className="text-content-muted">Saved value:</span>
        <Chip color="success" size="sm" variant="soft">
          {time ? formatClockTime(time, 12) : 'None'}
        </Chip>
      </div>
    </div>
  );
}
