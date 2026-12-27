'use client';

import type { JSX } from 'react';

import { Pagination } from '@ideasui/react';

const COLORS = ['primary', 'secondary', 'tertiary', 'neutral'] as const;

export function Colors(): JSX.Element {
  return (
    <div className="flex flex-col gap-5">
      {COLORS.map((color) => (
        <div key={color} className="flex flex-col gap-1.5">
          <span className="text-content-muted text-xs font-medium uppercase">{color}</span>
          <Pagination color={color} defaultPage={2} total={6} />
        </div>
      ))}
    </div>
  );
}
