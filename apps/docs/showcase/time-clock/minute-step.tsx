'use client';

import { useState } from 'react';
import { Button, ButtonGroup, TimeClock } from '@ideasui/react';

const STEPS = [1, 5, 15, 30] as const;

export function MinuteStep() {
  const [step, setStep] = useState<(typeof STEPS)[number]>(5);

  return (
    <div className="flex flex-col items-center gap-4">
      <ButtonGroup size="sm" variant="outline">
        {STEPS.map((item) => (
          <Button
            key={item}
            color={step === item ? 'primary' : 'neutral'}
            variant={step === item ? 'solid' : 'outline'}
            onPress={() => setStep(item)}
          >
            {item}m
          </Button>
        ))}
      </ButtonGroup>
      <TimeClock defaultValue="10:15" defaultView="minute" minuteStep={step} />
    </div>
  );
}
