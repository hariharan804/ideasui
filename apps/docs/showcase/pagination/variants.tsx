'use client';

import type { JSX } from 'react';

import { Pagination } from '@ideasui/react';

const VARIANTS = ['solid', 'flat', 'outline', 'ghost', 'bordered', 'minimal', 'pill'] as const;

export function Variants(): JSX.Element {
  return (
    <div className="flex flex-col gap-5">
      {VARIANTS.map((variant) => (
        <div key={variant} className="flex flex-col gap-1.5">
          <span className="text-content-muted text-xs font-medium uppercase">{variant}</span>
          <Pagination defaultPage={3} total={8} variant={variant} />
        </div>
      ))}
    </div>
  );
}
