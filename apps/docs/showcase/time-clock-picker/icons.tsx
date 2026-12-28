'use client';

import { TimeClockPicker } from '@ideasui/react';
import { AlarmClock, BellRing } from 'lucide-react';

export function Icons() {
  return (
    <div className="mx-auto flex w-full max-w-xs flex-col gap-4">
      <TimeClockPicker
        defaultValue="07:00"
        icon={<AlarmClock className="size-4" />}
        iconPosition="start"
        label="Start icon"
      />
      <TimeClockPicker
        defaultValue="18:30"
        icon={<BellRing className="size-4" />}
        iconPosition="end"
        isClearable={false}
        label="Custom end icon (no clear button)"
      />
    </div>
  );
}
