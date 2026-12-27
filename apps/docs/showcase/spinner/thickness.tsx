'use client';

import type { JSX } from 'react';

import { Spinner } from '@ideasui/react';

const THICKNESSES = ['thin', 'normal', 'thick'] as const;

export function Thickness(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-center gap-10">
      {THICKNESSES.map((thickness) => (
        <Spinner
          key={thickness}
          label={thickness}
          size="xl"
          thickness={thickness}
          variant="dual-ring"
        />
      ))}
    </div>
  );
}
