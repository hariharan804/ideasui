'use client';

import { useState } from 'react';
import { Timer } from 'lucide-react';
import { Button, Chip, TimePicker, formatTimeISO, type TimeValue } from '@ideasui/react';

export function Seconds() {
  const [value, setValue] = useState<TimeValue | null>({ hour: 16, minute: 45, second: 12 });

  return (
    <div className="border-border-base bg-surface flex w-full max-w-sm flex-col gap-4 rounded-2xl border p-5 shadow-xs">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="bg-info-subtle text-info flex size-9 items-center justify-center rounded-xl">
            <Timer aria-hidden="true" className="size-4.5" />
          </div>
          <div>
            <p className="text-content-primary text-sm font-semibold">Audit Timestamp</p>
            <p className="text-content-muted text-xs">Precision HH:mm:ss selection</p>
          </div>
        </div>
        <Chip color="neutral" size="sm" variant="outline">
          <span className="font-mono">{value ? formatTimeISO(value, true) : '--:--:--'}</span>
        </Chip>
      </div>

      <TimePicker
        showSeconds
        description="Includes the seconds column for logs and telemetry."
        hourCycle={24}
        label="Event timestamp"
        minuteStep={1}
        value={value}
        onChange={setValue}
      />

      <div className="flex items-center justify-end gap-2">
        <Button
          size="sm"
          type="button"
          variant="outline"
          onPress={() => {
            const now = new Date();

            setValue({
              hour: now.getHours(),
              minute: now.getMinutes(),
              second: now.getSeconds(),
            });
          }}
        >
          Capture current time
        </Button>
      </div>
    </div>
  );
}
