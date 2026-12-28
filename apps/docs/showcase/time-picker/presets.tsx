'use client';

import { useState } from 'react';
import {
  Chip,
  Divider,
  TimePicker,
  formatTimeDisplay,
  type TimePreset,
  type TimeValue,
} from '@ideasui/react';

const CUSTOM_PRESETS: readonly TimePreset[] = [
  { id: 'early', label: '08:30 AM', value: { hour: 8, minute: 30, second: 0 } },
  { id: 'standup', label: '10:00 AM', value: { hour: 10, minute: 0, second: 0 } },
  { id: 'lunch', label: '01:00 PM', value: { hour: 13, minute: 0, second: 0 } },
  { id: 'wrap', label: '05:00 PM', value: { hour: 17, minute: 0, second: 0 } },
];

export function Presets() {
  const [value, setValue] = useState<TimeValue | null>({ hour: 10, minute: 0, second: 0 });

  return (
    <div className="border-border-base bg-surface flex w-full max-w-md flex-col gap-4 rounded-2xl border p-5 shadow-xs">
      <div className="flex items-center justify-between gap-2">
        <p className="text-content-primary text-sm font-semibold">Appointment Slots</p>
        <Chip color="primary" size="sm" variant="soft">
          {formatTimeDisplay(value, 12, false) ?? 'None'}
        </Chip>
      </div>

      <TimePicker
        showPresets
        description="Built-in business-hour shortcuts."
        label="Quick appointment"
        value={value}
        onChange={setValue}
      />

      <Divider />

      <TimePicker
        defaultValue="08:30"
        description="Custom team check-in preset chips inside the popover."
        label="Team check-in"
        presets={CUSTOM_PRESETS}
      />
    </div>
  );
}
