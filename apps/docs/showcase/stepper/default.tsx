'use client';

import { useState } from 'react';
import { Button, Stepper } from '@ideasui/react';

const STEPS = [
  { id: 'account', title: 'Account', description: 'Create credentials' },
  { id: 'workspace', title: 'Workspace', description: 'Configure team' },
  { id: 'billing', title: 'Billing', description: 'Choose plan' },
  { id: 'launch', title: 'Launch', description: 'Ready to ship' },
];

export function Default() {
  const [step, setStep] = useState(1);

  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <Stepper activeStep={step} steps={STEPS} onStepChange={setStep} />
      <div className="flex items-center justify-between pt-1">
        <Button
          isDisabled={step === 0}
          size="sm"
          variant="outline"
          onPress={() => setStep((s) => Math.max(0, s - 1))}
        >
          Back
        </Button>
        <Button
          size="sm"
          variant="solid"
          onPress={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
        >
          {step === STEPS.length - 1 ? 'Complete' : 'Continue'}
        </Button>
      </div>
    </div>
  );
}
