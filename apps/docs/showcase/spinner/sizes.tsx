'use client';

import type { JSX } from 'react';

import { Spinner } from '@ideasui/react';

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const;

export function Sizes(): JSX.Element {
  return (
    <div className="flex flex-wrap items-end justify-center gap-8">
      {SIZES.map((size) => (
        <Spinner key={size} label={size} size={size} />
      ))}
    </div>
  );
}
