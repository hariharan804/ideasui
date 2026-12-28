'use client';

import { TimePicker } from '@ideasui/react';

export function HourOnly() {
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
      <div className="border-border-base bg-surface rounded-2xl border p-4 shadow-xs">
        <TimePicker
          defaultValue="09:00"
          description="12-hour clock selecting whole hours only."
          hourCycle={12}
          label="Hour only (12h)"
          pickerMode="hour"
        />
      </div>
      <div className="border-border-base bg-surface rounded-2xl border p-4 shadow-xs">
        <TimePicker
          defaultValue="14:00"
          description="24-hour clock selecting whole hours only."
          hourCycle={24}
          label="Hour only (24h)"
          pickerMode="hour"
        />
      </div>
    </div>
  );
}
