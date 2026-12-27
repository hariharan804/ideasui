'use client';

import { ProgressBar } from '@ideasui/react';

export function Indeterminate() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-5">
      <ProgressBar isIndeterminate color="primary" label="Preparing production build..." />
      <ProgressBar isIndeterminate color="info" label="Syncing workspace index..." size="sm" />
    </div>
  );
}
