'use client';

import type { JSX } from 'react';

import { Button, Tooltip } from '@ideasui/react';

const SIZES = ['sm', 'md', 'lg'] as const;

export function Sizes(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {SIZES.map((size) => (
        <Tooltip key={size} content={`Tooltip size="${size}"`} size={size}>
          <Button size={size} variant="outline">
            size=&quot;{size}&quot;
          </Button>
        </Tooltip>
      ))}
    </div>
  );
}
