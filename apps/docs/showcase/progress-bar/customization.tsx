'use client';

import { Sparkles } from 'lucide-react';
import { Chip, ProgressBar } from '@ideasui/react';

export function Customization() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-5">
      {/* 1. Slot overrides via classNames */}
      <ProgressBar
        showValueLabel
        classNames={{
          header: 'mb-0.5',
          label: 'text-content-primary text-xs font-semibold tracking-wide uppercase',
          value: 'bg-primary-subtle text-primary rounded-full px-2 py-0.5 font-sans font-semibold',
          track: 'bg-surface-muted/80 h-3 rounded-lg p-0.5',
          indicator: 'bg-primary rounded-md',
        }}
        label="Custom slot styling"
        value={72}
      />

      {/* 2. Rich custom header with icon & Chip via compound API */}
      <div className="border-border-base bg-surface rounded-2xl border p-4 shadow-xs">
        <ProgressBar color="success" size="lg" value={88} variant="gradient">
          <ProgressBar.Header className="mb-1 items-center">
            <div className="flex items-center gap-2">
              <Sparkles aria-hidden="true" className="text-success size-4" />
              <ProgressBar.Label className="text-sm font-semibold">
                Design token coverage
              </ProgressBar.Label>
              <Chip color="success" size="sm" variant="soft">
                On track
              </Chip>
            </div>
            <ProgressBar.Value className="text-success text-sm font-bold" />
          </ProgressBar.Header>
          <ProgressBar.Track className="bg-success-subtle">
            <ProgressBar.Indicator />
          </ProgressBar.Track>
        </ProgressBar>
      </div>
    </div>
  );
}
