'use client';

import { DatePicker } from '@ideasui/react';

export function Sizes() {
  return (
    <div className="border-border-base bg-surface flex w-full max-w-md flex-col gap-4 rounded-2xl border p-5 shadow-xs">
      <DatePicker
        defaultValue="2026-12-28"
        description="Compact table & toolbar density."
        label="Small (sm)"
        size="sm"
      />
      <DatePicker
        defaultValue="2026-12-28"
        description="Standard application form height."
        label="Medium (md)"
        size="md"
      />
      <DatePicker
        defaultValue="2026-12-28"
        description="Touch-friendly hero or checkout flows."
        label="Large (lg)"
        size="lg"
      />
    </div>
  );
}
