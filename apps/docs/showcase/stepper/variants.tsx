'use client';

import { Stepper, Text } from '@ideasui/react';

const STEPS = [
  { id: '1', title: 'Details' },
  { id: '2', title: 'Payment' },
  { id: '3', title: 'Confirm' },
];

const VARIANTS = ['default', 'outline', 'solid', 'bar', 'dots'] as const;

export function Variants() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-6">
      {VARIANTS.map((variant) => (
        <div key={variant} className="flex flex-col gap-2">
          <Text
            className="text-content-muted text-[10px] font-semibold tracking-wider uppercase"
            variant="caption"
          >
            {variant}
          </Text>
          <Stepper activeStep={1} steps={STEPS} variant={variant} />
        </div>
      ))}
    </div>
  );
}
