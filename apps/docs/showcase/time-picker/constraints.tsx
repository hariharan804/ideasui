'use client';

import { useState } from 'react';
import { ClockAlert } from 'lucide-react';
import { Chip, Switch, TimePicker } from '@ideasui/react';

export function Constraints() {
  const [isReadOnly, setIsReadOnly] = useState(false);

  return (
    <div className="border-border-base bg-surface flex w-full max-w-sm flex-col gap-4 rounded-2xl border p-5 shadow-xs">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="bg-warning-subtle text-warning flex size-9 items-center justify-center rounded-xl">
            <ClockAlert aria-hidden="true" className="size-4.5" />
          </div>
          <div>
            <p className="text-content-primary text-sm font-semibold">Support Window</p>
            <p className="text-content-muted text-xs">09:00 AM – 06:00 PM only</p>
          </div>
        </div>
        <Chip color="warning" size="sm" variant="soft">
          Bounded
        </Chip>
      </div>

      <TimePicker
        defaultValue="10:00"
        description="Times outside business hours are automatically disabled."
        isReadOnly={isReadOnly}
        label="Callback time"
        maxTime="18:00"
        minTime="09:00"
      />

      <div className="border-border-base border-t pt-3">
        <Switch isSelected={isReadOnly} size="sm" onChange={setIsReadOnly}>
          Lock selection (read-only)
        </Switch>
      </div>
    </div>
  );
}
