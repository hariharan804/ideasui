'use client';

import { ProgressBar } from '@ideasui/react';

export function Rtl() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-5" dir="rtl">
      <ProgressBar showValueLabel color="primary" label="جارٍ رفع الملفات..." value={68} />
      <ProgressBar isIndeterminate color="info" label="جارٍ التحضير..." size="sm" />
    </div>
  );
}
