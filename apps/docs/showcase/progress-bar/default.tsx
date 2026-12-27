'use client';

import { ProgressBar } from '@ideasui/react';

export function Default() {
  return (
    <div className="w-full max-w-lg">
      <ProgressBar showValueLabel label="Uploading assets..." value={68} />
    </div>
  );
}
