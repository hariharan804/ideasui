'use client';

import { ProgressBar } from '@ideasui/react';

export function ValueFormat() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-5">
      <ProgressBar
        showValueLabel
        color="warning"
        label="Cloud storage"
        maxValue={100}
        minValue={0}
        value={78}
        valueLabel="78 GB of 100 GB"
      />
      <ProgressBar
        showValueLabel
        color="success"
        formatOptions={{ style: 'currency', currency: 'USD' }}
        label="Funding goal"
        maxValue={50_000}
        value={34_250}
      />
    </div>
  );
}
