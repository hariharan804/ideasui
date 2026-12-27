'use client';

import { Alert } from '@ideasui/react';

const RADII = [
  { radius: 'none' as const, label: 'None', description: 'Sharp 0px corners.' },
  { radius: 'sm' as const, label: 'Small', description: 'Subtle rounded edges.' },
  { radius: 'md' as const, label: 'Medium', description: 'Classic compact corner radius.' },
  { radius: 'lg' as const, label: 'Large (default)', description: 'Modern soft rounded banner.' },
  { radius: 'full' as const, label: 'Full', description: 'Pill-shaped single-line alert.' },
];

export function Radius() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      {RADII.map((item) => (
        <Alert
          key={item.radius}
          description={item.radius === 'full' ? undefined : item.description}
          radius={item.radius}
          size={item.radius === 'full' ? 'sm' : 'md'}
          status="info"
          title={item.radius === 'full' ? 'Full radius — pill style alert banner' : item.label}
          variant="soft"
        />
      ))}
    </div>
  );
}
