'use client';

import { useMemo, useState } from 'react';
import { Chip, DatePicker, Divider, fromISODate, type CalendarDate } from '@ideasui/react';

function buildCustomPresets() {
  const base = fromISODate('2026-12-28');
  const q1Start = fromISODate('2027-01-04');

  if (!base || !q1Start) {
    return [];
  }

  return [
    { id: 'sprint-end', label: 'End of sprint', value: base.add({ days: 4 }) },
    { id: 'q1-start', label: 'Start of Q1', value: q1Start },
    { id: 'next-30', label: 'In 30 days', value: base.add({ days: 30 }) },
  ];
}

export function Presets() {
  const [dueDate, setDueDate] = useState<CalendarDate | null>(() => fromISODate('2026-12-28'));
  const customPresets = useMemo(() => buildCustomPresets(), []);

  return (
    <div className="border-border-base bg-surface flex w-full max-w-md flex-col gap-4 rounded-2xl border p-5 shadow-xs">
      <div className="flex items-center justify-between gap-2">
        <p className="text-content-primary text-sm font-semibold">Release Planning</p>
        <Chip color="primary" size="sm" variant="soft">
          {dueDate ? dueDate.toString() : 'Unscheduled'}
        </Chip>
      </div>

      <DatePicker
        showPresets
        description="Built-in Today, Tomorrow, and Next week shortcuts."
        label="Target ship date"
        value={dueDate}
        onChange={setDueDate}
      />

      <Divider />

      <DatePicker
        description="Pass custom presets tailored to your domain workflow."
        label="Milestone deadline"
        placeholder="Choose milestone"
        presets={customPresets}
      />
    </div>
  );
}
