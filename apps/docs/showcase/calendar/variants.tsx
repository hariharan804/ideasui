'use client';

import { Calendar } from '@ideasui/react';

const VARIANTS = [
  { key: 'bordered', label: 'Bordered' },
  { key: 'surface', label: 'Surface' },
  { key: 'shadow', label: 'Shadow' },
  { key: 'flat', label: 'Flat' },
] as const;

export function Variants() {
  return (
    <div className="grid grid-cols-2 gap-6 max-sm:grid-cols-1">
      {VARIANTS.map((item) => (
        <div key={item.key} className="flex flex-col items-center gap-2">
          <span className="text-content-secondary text-xs font-semibold tracking-wide uppercase">
            {item.label}
          </span>
          <Calendar
            aria-label={`${item.label} calendar`}
            defaultFocusedDate="2026-12-15"
            defaultValue="2026-12-15"
            showTodayButton={false}
            size="sm"
            variant={item.key}
          />
        </div>
      ))}
    </div>
  );
}
