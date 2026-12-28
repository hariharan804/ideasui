'use client';

import { useState } from 'react';
import { Clock } from 'lucide-react';
import { Chip, TimePicker, formatTimeISO, type TimeValue } from '@ideasui/react';

export function Default() {
  const [value, setValue] = useState<TimeValue | null>(null);

  return (
    <div className="border-border-base bg-surface w-full max-w-sm rounded-2xl border p-5 shadow-xs">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="bg-primary-subtle text-primary flex size-9 items-center justify-center rounded-xl">
            <Clock aria-hidden="true" className="size-4.5" />
          </div>
          <div>
            <p className="text-content-primary text-sm font-semibold">Meeting Time</p>
            <p className="text-content-muted text-xs">12-hour clock with AM/PM</p>
          </div>
        </div>
        <Chip color={value ? 'primary' : 'neutral'} size="sm" variant="soft">
          {value ? formatTimeISO(value) : 'No time'}
        </Chip>
      </div>

      <TimePicker
        description="Scroll columns to pick hour, minute, and period."
        label="Start time"
        placeholder="Choose time"
        value={value}
        onChange={setValue}
      />
    </div>
  );
}
