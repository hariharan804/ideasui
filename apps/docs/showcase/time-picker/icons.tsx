'use client';

import { AlarmClock, Eraser } from 'lucide-react';
import { TimePicker } from '@ideasui/react';

export function Icons() {
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
      <div className="border-border-base bg-surface rounded-2xl border p-4 shadow-xs">
        <TimePicker
          defaultValue="09:30"
          description="Default clock icon positioned at start."
          iconPosition="start"
          label="Icon at start"
        />
      </div>
      <div className="border-border-base bg-surface rounded-2xl border p-4 shadow-xs">
        <TimePicker
          clearIcon={<Eraser aria-hidden="true" className="size-3.5" />}
          defaultValue="14:15"
          description="Custom trigger and clear icons."
          icon={<AlarmClock aria-hidden="true" className="text-primary size-4" />}
          iconPosition="start"
          label="Custom icons"
        />
      </div>
      <div className="border-border-base bg-surface rounded-2xl border p-4 shadow-xs">
        <TimePicker
          defaultValue="11:00"
          description="Hide clear icon via isClearable={false}."
          isClearable={false}
          label="Non-clearable"
        />
      </div>
      <div className="border-border-base bg-surface rounded-2xl border p-4 shadow-xs">
        <TimePicker
          defaultValue="16:45"
          description="Compact auto-width for inline rows."
          fullWidth={false}
          label="Auto width"
        />
      </div>
    </div>
  );
}
