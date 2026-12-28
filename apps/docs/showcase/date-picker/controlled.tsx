'use client';

import { useState } from 'react';
import {
  Button,
  Chip,
  DatePicker,
  fromISODate,
  toISODate,
  type CalendarDate,
} from '@ideasui/react';

const TODAY_FALLBACK = fromISODate('2026-12-28');

export function Controlled() {
  const [value, setValue] = useState<CalendarDate | null>(TODAY_FALLBACK);

  return (
    <div className="border-border-base bg-surface flex w-full max-w-md flex-col gap-4 rounded-2xl border p-5 shadow-xs">
      <div className="flex items-center justify-between gap-2">
        <p className="text-content-primary text-sm font-semibold">Controlled State</p>
        <Chip color={value ? 'primary' : 'neutral'} size="sm" variant="soft">
          {toISODate(value) ?? 'Empty'}
        </Chip>
      </div>

      <DatePicker
        description="Driven by external React state and action buttons."
        label="Selected date"
        value={value}
        onChange={setValue}
      />

      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" onPress={() => setValue(TODAY_FALLBACK)}>
          Set Dec 28
        </Button>
        <Button
          size="sm"
          variant="outline"
          onPress={() => setValue((prev) => (prev ?? TODAY_FALLBACK)?.add({ days: 7 }) ?? null)}
        >
          +7 days
        </Button>
        <Button size="sm" variant="ghost" onPress={() => setValue(null)}>
          Clear
        </Button>
      </div>
    </div>
  );
}
