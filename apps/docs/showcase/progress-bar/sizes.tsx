'use client';

import { ProgressBar } from '@ideasui/react';

export function Sizes() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-5">
      <ProgressBar showValueLabel label="Extra Small (xs)" size="xs" value={45} />
      <ProgressBar showValueLabel label="Small (sm)" size="sm" value={60} />
      <ProgressBar showValueLabel label="Medium (md — default)" size="md" value={75} />
      <ProgressBar showValueLabel label="Large (lg)" size="lg" value={90} />
    </div>
  );
}
