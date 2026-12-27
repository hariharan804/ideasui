'use client';

import type { JSX } from 'react';

import { Pagination } from '@ideasui/react';

const SIZES = ['sm', 'md', 'lg'] as const;

export function Sizes(): JSX.Element {
  return (
    <div className="flex flex-col gap-5">
      {SIZES.map((size) => (
        <div key={size} className="flex flex-col gap-1.5">
          <span className="text-content-muted text-xs font-medium uppercase">{size}</span>
          <Pagination defaultPage={2} size={size} total={6} />
        </div>
      ))}
    </div>
  );
}
