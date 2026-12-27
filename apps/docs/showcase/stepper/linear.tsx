'use client';

import { useState } from 'react';
import { Button, Stepper } from '@ideasui/react';

const STEPS = [
  { id: 'info', title: 'Basic Info', description: 'Required first' },
  { id: 'verify', title: 'Verify Email', description: 'Locked until step 1' },
  { id: 'launch', title: 'Launch', description: 'Final review' },
];

export function Linear() {
  const [step, setStep] = useState(0);

  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <Stepper isLinear activeStep={step} color="success" steps={STEPS} onStepChange={setStep} />
      <div className="flex items-center gap-2">
        <Button
          isDisabled={step === 0}
          size="sm"
          variant="outline"
          onPress={() => setStep((s) => Math.max(0, s - 1))}
        >
          Previous
        </Button>
        <Button size="sm" onPress={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}>
          Mark complete &amp; next
        </Button>
      </div>
    </div>
  );
}
