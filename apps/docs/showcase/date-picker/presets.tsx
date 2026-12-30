'use client';

import { useMemo, useState } from 'react';
import { Chip, DatePicker, Divider, fromISODate, type CalendarDate } from '@ideasui/react';

function buildCustomPresets() {
  const base = fromISODate('2026-12-28');
  const q1Start = fromISODate('2027-01-04');
  const q1Mid = fromISODate('2027-02-15');
  const q1End = fromISODate('2027-03-31');

  if (!base || !q1Start || !q1Mid || !q1End) {
    return [];
  }

  return [
    { id: 'today', label: 'Today (immediate)', value: base },
    { id: 'sprint-end', label: 'End of current sprint', value: base.add({ days: 4 }) },
    { id: 'q1-start', label: 'Start of Q1 2027 fiscal cycle', value: q1Start },
    { id: 'plus-14', label: 'Two weeks from today', value: base.add({ days: 14 }) },
    { id: 'plus-30', label: 'In 30 calendar days', value: base.add({ days: 30 }) },
    { id: 'q1-mid', label: 'Mid-quarter review checkpoint', value: q1Mid },
    { id: 'plus-60', label: 'In 60 calendar days', value: base.add({ days: 60 }) },
    { id: 'q1-end', label: 'End of Q1 2027', value: q1End },
    { id: 'plus-120', label: 'Next renewal window (+120d)', value: base.add({ days: 120 }) },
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
        description="Long labels wrap cleanly and scroll smoothly without clipping."
        label="Milestone deadline (scrollable presets)"
        placeholder="Choose milestone"
        presets={customPresets}
      />
    </div>
  );
}
