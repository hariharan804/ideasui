'use client';

import { ProgressBar } from '@ideasui/react';

export function Compound() {
  return (
    <div className="border-border-base bg-surface w-full max-w-lg rounded-2xl border p-4 shadow-xs">
      <ProgressBar color="info" size="md" value={82}>
        <ProgressBar.Header className="mb-1">
          <ProgressBar.Label>Profile completion</ProgressBar.Label>
          <ProgressBar.Value className="text-primary font-semibold" />
        </ProgressBar.Header>
        <ProgressBar.Track>
          <ProgressBar.Indicator />
        </ProgressBar.Track>
      </ProgressBar>
      <p className="text-content-muted mt-2 text-xs">Add your team avatar to reach 100%.</p>
    </div>
  );
}
