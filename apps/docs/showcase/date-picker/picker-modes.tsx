'use client';

import { DatePicker } from '@ideasui/react';

const MODES = [
  { mode: 'date', label: 'Full Date', hint: 'Day + Month + Year', defaultValue: '2026-12-28' },
  {
    mode: 'day',
    label: 'Day Only',
    hint: 'Pick day 1–31 (e.g. billing day)',
    defaultValue: '2026-01-15',
  },
  { mode: 'month', label: 'Month Only', hint: 'Pick Jan–Dec only', defaultValue: '2026-06-01' },
  { mode: 'year', label: 'Year Only', hint: 'Pick decade/year only', defaultValue: '2026-01-01' },
  {
    mode: 'day-month',
    label: 'Day & Month',
    hint: 'No year (e.g. anniversary)',
    defaultValue: '2026-08-14',
  },
  {
    mode: 'month-year',
    label: 'Month & Year',
    hint: 'Card expiry / billing period',
    defaultValue: '2028-04-01',
  },
] as const;

export function PickerModes() {
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
      {MODES.map((item) => (
        <div
          key={item.mode}
          className="border-border-base bg-surface rounded-2xl border p-4 shadow-xs"
        >
          <DatePicker
            defaultValue={item.defaultValue}
            description={item.hint}
            label={item.label}
            pickerMode={item.mode}
          />
        </div>
      ))}
    </div>
  );
}
