'use client';

import { DatePicker } from '@ideasui/react';

const VARIANT_ITEMS = [
  { variant: 'outline', label: 'Outline', hint: 'Default forms & settings' },
  { variant: 'filled', label: 'Filled', hint: 'Subtle filter toolbars' },
  { variant: 'shadow', label: 'Shadow', hint: 'Floating booking widgets' },
  { variant: 'flushed', label: 'Flushed', hint: 'Minimal inline editors' },
] as const;

export function Variants() {
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
      {VARIANT_ITEMS.map((item) => (
        <div
          key={item.variant}
          className="border-border-base bg-surface rounded-2xl border p-4 shadow-xs"
        >
          <DatePicker
            defaultValue="2026-12-28"
            description={item.hint}
            label={item.label}
            variant={item.variant}
          />
        </div>
      ))}
    </div>
  );
}
