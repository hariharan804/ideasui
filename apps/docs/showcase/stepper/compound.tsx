'use client';

import { useState } from 'react';
import { Button, Stepper } from '@ideasui/react';

export function Compound() {
  const [step, setStep] = useState(0);

  return (
    <div className="border-border-base bg-surface w-full max-w-lg rounded-2xl border p-5 shadow-xs sm:p-6">
      <Stepper activeStep={step} orientation="vertical" onStepChange={setStep}>
        <Stepper.Item step={0}>
          <Stepper.Trigger>
            <Stepper.Indicator />
            <div className="flex flex-col">
              <Stepper.Title>Workspace setup</Stepper.Title>
              <Stepper.Description>Name your organization and slug</Stepper.Description>
            </div>
          </Stepper.Trigger>
          <Stepper.Content>
            <div className="border-border-base bg-surface-subtle/60 flex flex-col gap-3 rounded-xl border p-3.5">
              <p className="text-content-secondary text-xs leading-relaxed">
                Hariharan and Lavanya will be added as initial workspace admins.
              </p>
              <div className="flex items-center gap-2">
                <Button size="sm" onPress={() => setStep(1)}>
                  Continue
                </Button>
              </div>
            </div>
          </Stepper.Content>
          <Stepper.Separator />
        </Stepper.Item>

        <Stepper.Item step={1}>
          <Stepper.Trigger>
            <Stepper.Indicator />
            <div className="flex flex-col">
              <Stepper.Title>Connect repository</Stepper.Title>
              <Stepper.Description>Optional</Stepper.Description>
            </div>
          </Stepper.Trigger>
          <Stepper.Content>
            <div className="border-border-base bg-surface-subtle/60 flex flex-col gap-3 rounded-xl border p-3.5">
              <p className="text-content-secondary text-xs leading-relaxed">
                Link a GitHub repository to enable automated preview builds and token sync.
              </p>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline" onPress={() => setStep(0)}>
                  Back
                </Button>
                <Button color="success" size="sm" onPress={() => setStep(2)}>
                  Finish setup
                </Button>
              </div>
            </div>
          </Stepper.Content>
          <Stepper.Separator />
        </Stepper.Item>

        <Stepper.Item step={2}>
          <Stepper.Trigger>
            <Stepper.Indicator />
            <div className="flex flex-col">
              <Stepper.Title>Ready to ship</Stepper.Title>
              <Stepper.Description>Your workspace is live</Stepper.Description>
            </div>
          </Stepper.Trigger>
        </Stepper.Item>
      </Stepper>
    </div>
  );
}
