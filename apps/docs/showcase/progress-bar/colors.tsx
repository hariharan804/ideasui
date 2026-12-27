'use client';

import { ProgressBar } from '@ideasui/react';

const ITEMS = [
  { color: 'default' as const, label: 'Default', value: 40 },
  { color: 'primary' as const, label: 'Primary', value: 65 },
  { color: 'secondary' as const, label: 'Secondary', value: 55 },
  { color: 'success' as const, label: 'Success', value: 100 },
  { color: 'warning' as const, label: 'Warning', value: 82 },
  { color: 'danger' as const, label: 'Danger', value: 94 },
  { color: 'info' as const, label: 'Info', value: 50 },
];

export function Colors() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-4">
      {ITEMS.map((item) => (
        <ProgressBar
          key={item.color}
          showValueLabel
          color={item.color}
          label={item.label}
          value={item.value}
        />
      ))}
    </div>
  );
}
