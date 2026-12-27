'use client';

import type { JSX } from 'react';

import { Spinner } from '@ideasui/react';

const PLACEMENTS = ['top', 'bottom', 'start', 'end'] as const;

export function Labels(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      {PLACEMENTS.map((labelPlacement) => (
        <Spinner
          key={labelPlacement}
          label={labelPlacement}
          labelPlacement={labelPlacement}
          size="sm"
        />
      ))}
    </div>
  );
}
