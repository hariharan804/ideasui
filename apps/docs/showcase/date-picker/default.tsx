'use client';

import { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { Chip, DatePicker, type CalendarDate } from '@ideasui/react';

export function Default() {
  const [value, setValue] = useState<CalendarDate | null>(null);

  return (
    <div className="border-border-base bg-surface w-full max-w-sm rounded-2xl border p-5 shadow-xs">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="bg-primary-subtle text-primary flex size-9 items-center justify-center rounded-xl">
            <CalendarDays aria-hidden="true" className="size-4.5" />
          </div>
          <div>
            <p className="text-content-primary text-sm font-semibold">Trip Schedule</p>
            <p className="text-content-muted text-xs">Choose your departure date</p>
          </div>
        </div>
        <Chip color={value ? 'primary' : 'neutral'} size="sm" variant="soft">
          {value ? value.toString() : 'No date'}
        </Chip>
      </div>

      <DatePicker
        description="Click the month header to jump across months and years."
        label="Departure date"
        placeholder="Select departure"
        value={value}
        onChange={setValue}
      />
    </div>
  );
}
