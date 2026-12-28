'use client';

import { useState } from 'react';
import { Chip, TimePicker, formatTimeISO, type TimeValue } from '@ideasui/react';

const STEPS = [5, 15, 30] as const;

export function TwentyFourHour() {
  const [step, setStep] = useState<number>(15);
  const [value, setValue] = useState<TimeValue | null>({ hour: 14, minute: 30, second: 0 });

  return (
    <div className="border-border-base bg-surface flex w-full max-w-sm flex-col gap-4 rounded-2xl border p-5 shadow-xs">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-content-primary text-sm font-semibold">Operations Schedule</p>
          <p className="text-content-muted text-xs">24-hour military clock</p>
        </div>
        <Chip color="primary" size="sm" variant="soft">
          {value ? formatTimeISO(value) : '--:--'}
        </Chip>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-content-secondary text-xs font-medium">Step:</span>
        {STEPS.map((item) => (
          <Chip
            key={item}
            color={step === item ? 'primary' : 'neutral'}
            isSelected={step === item}
            mode="selectable"
            size="sm"
            variant={step === item ? 'solid' : 'soft'}
            onChange={() => setStep(item)}
          >
            {item}m
          </Chip>
        ))}
      </div>

      <TimePicker
        description={`Minute column increments every ${step} minutes.`}
        hourCycle={24}
        label="Shift start"
        minuteStep={step}
        value={value}
        onChange={setValue}
      />
    </div>
  );
}
