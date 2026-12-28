'use client';

import { DatePicker } from '@ideasui/react';

export function FullWidth() {
  return (
    <div className="border-border-base bg-surface flex w-full max-w-xl flex-col gap-5 rounded-2xl border p-5 shadow-xs">
      <DatePicker
        fullWidth
        defaultValue="2026-12-28"
        description="Stretches across 100% of its parent container (default)."
        label="Full width (true)"
      />
      <DatePicker
        defaultValue="2026-12-28"
        description="Shrink-wraps neatly for inline toolbars and filters."
        fullWidth={false}
        label="Auto width (fullWidth={false})"
      />
    </div>
  );
}
