'use client';

import { ProgressBar } from '@ideasui/react';

export function Variants() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-5">
      <ProgressBar
        showValueLabel
        color="primary"
        label="Solid"
        size="lg"
        value={64}
        variant="solid"
      />
      <ProgressBar
        showValueLabel
        color="info"
        label="Striped"
        size="lg"
        value={64}
        variant="striped"
      />
      <ProgressBar
        showValueLabel
        color="success"
        label="Animated"
        size="lg"
        value={64}
        variant="animated"
      />
      <ProgressBar
        showValueLabel
        color="warning"
        label="Gradient"
        size="lg"
        value={64}
        variant="gradient"
      />
    </div>
  );
}
