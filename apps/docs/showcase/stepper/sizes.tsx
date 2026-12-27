'use client';

import { Stepper } from '@ideasui/react';

const STEPS = [
  { id: '1', title: 'Step 1' },
  { id: '2', title: 'Step 2' },
  { id: '3', title: 'Step 3' },
];

export function Sizes() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-6">
      <Stepper activeStep={1} size="sm" steps={STEPS} />
      <Stepper activeStep={1} size="md" steps={STEPS} />
      <Stepper activeStep={1} size="lg" steps={STEPS} />
    </div>
  );
}
