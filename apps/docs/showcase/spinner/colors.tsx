'use client';

import type { JSX } from 'react';

import { Spinner } from '@ideasui/react';

const COLORS = [
  'default',
  'primary',
  'secondary',
  'tertiary',
  'success',
  'warning',
  'danger',
  'info',
] as const;

export function Colors(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      {COLORS.map((color) => (
        <Spinner key={color} color={color} label={color} size="md" />
      ))}
    </div>
  );
}
