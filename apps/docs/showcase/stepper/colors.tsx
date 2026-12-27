'use client';

import { useState } from 'react';
import { Stepper, Text } from '@ideasui/react';

const STEPS = [
  { id: '1', title: 'Plan', description: 'Define scope' },
  { id: '2', title: 'Build', description: 'Implement UI' },
  { id: '3', title: 'Ship', description: 'Publish npm' },
] as const;

const COLORS = [
  { color: 'primary' as const, label: 'Primary' },
  { color: 'secondary' as const, label: 'Secondary' },
  { color: 'success' as const, label: 'Success' },
  { color: 'warning' as const, label: 'Warning' },
  { color: 'danger' as const, label: 'Danger' },
  { color: 'info' as const, label: 'Info' },
] as const;

export function Colors() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      {COLORS.map((item) => (
        <div
          key={item.color}
          className="border-border-base bg-surface flex flex-col gap-3 rounded-2xl border p-4 shadow-xs"
        >
          <Text
            className="text-content-muted text-[10px] font-semibold tracking-wider uppercase"
            variant="caption"
          >
            {item.label}
          </Text>
          <Stepper
            activeStep={activeStep}
            aria-label={`${item.label} stepper`}
            color={item.color}
            steps={STEPS}
            onStepChange={setActiveStep}
          />
        </div>
      ))}
    </div>
  );
}
