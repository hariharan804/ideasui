'use client';

import type { JSX } from 'react';

import { Spinner } from '@ideasui/react';

const VARIANTS = [
  'circular',
  'ring',
  'dual-ring',
  'dashed',
  'gradient',
  'orbit',
  'pulse',
  'fade',
  'clock',
  'hourglass',
  'heartbeat',
  'cradle',
  'bar',
  'climbing-box',
  'hash',
  'dots',
  'bounce',
  'bars',
  'wave',
  'grid',
  'square',
  'sparkle',
  'aurora',
  'neural',
  'typing',
  'dash-arc',
  'chase-dots',
  'text-circle',
  'loading-text',
  'shimmer-text',
  'comet',
  'infinity',
  'triad-orbit',
  'sound-wave',
  'accordion-wave',
  'swirl',
  'diamond-pixel',
  'material',
  'download',
  'cloud',
  'logo-ring',
  'logo',
] as const;

export function Variants(): JSX.Element {
  return (
    <div className="grid grid-cols-3 place-items-center gap-x-8 gap-y-7 sm:grid-cols-5 md:grid-cols-5">
      {VARIANTS.map((variant) => (
        <Spinner key={variant} label={variant} size="lg" variant={variant} />
      ))}
    </div>
  );
}
