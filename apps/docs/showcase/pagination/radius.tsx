'use client';

import type { JSX } from 'react';

import { Pagination } from '@ideasui/react';

const RADII = ['none', 'sm', 'md', 'lg', 'full'] as const;

export function Radius(): JSX.Element {
  return (
    <div className="flex flex-col gap-4">
      {RADII.map((radius) => (
        <div key={radius} className="flex flex-col gap-1.5">
          <span className="text-content-muted text-xs font-medium uppercase">{radius}</span>
          <Pagination defaultPage={2} radius={radius} size="sm" total={6} />
        </div>
      ))}
    </div>
  );
}
