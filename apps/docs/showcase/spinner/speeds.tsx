'use client';

import type { JSX } from 'react';

import { Spinner } from '@ideasui/react';

const SPEEDS = ['slow', 'normal', 'fast'] as const;

export function Speeds(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      {SPEEDS.map((speed) => (
        <Spinner key={speed} label={speed} size="lg" speed={speed} variant="ring" />
      ))}
    </div>
  );
}
