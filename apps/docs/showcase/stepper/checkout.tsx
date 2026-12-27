'use client';

import { useState } from 'react';
import { Button, InputField, Stepper } from '@ideasui/react';

export function Checkout() {
  const [step, setStep] = useState(0);

  return (
    <div className="border-border-base bg-surface flex w-full max-w-2xl flex-col gap-6 rounded-2xl border p-6 shadow-xs">
      <Stepper
        activeStep={step}
        size="sm"
        steps={[
          { id: 'shipping', title: 'Shipping', description: 'Delivery address' },
          { id: 'payment', title: 'Payment', description: 'Card or UPI' },
          { id: 'confirm', title: 'Confirm', description: 'Place order' },
        ]}
        variant="bar"
        onStepChange={setStep}
      />

      <div className="bg-surface-subtle/60 rounded-xl p-4">
        {step === 0 && (
          <div className="grid gap-3 sm:grid-cols-2">
            <InputField defaultValue="Hariharan" label="Full name" size="sm" variant="outline" />
            <InputField defaultValue="Tiruvannamalai" label="City" size="sm" variant="outline" />
          </div>
        )}
        {step === 1 && (
          <InputField
            defaultValue="•••• •••• •••• 4242"
            label="Card number"
            size="sm"
            variant="outline"
          />
        )}
        {step === 2 && (
          <p className="text-content-primary text-sm font-medium">
            Order total: <span className="tabular-nums">$237.00</span> — ready to confirm.
          </p>
        )}
      </div>

      <div className="flex items-center justify-between">
        <Button
          isDisabled={step === 0}
          size="sm"
          variant="outline"
          onPress={() => setStep((s) => Math.max(0, s - 1))}
        >
          Back
        </Button>
        <Button
          color={step === 2 ? 'success' : 'primary'}
          size="sm"
          onPress={() => setStep((s) => Math.min(2, s + 1))}
        >
          {step === 2 ? 'Place order' : 'Next step'}
        </Button>
      </div>
    </div>
  );
}
