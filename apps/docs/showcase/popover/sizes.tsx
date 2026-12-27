'use client';

import type { JSX } from 'react';

import { Button, Popover } from '@ideasui/react';

const SIZES = ['xs', 'sm', 'md', 'lg'] as const;

export function Sizes(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {SIZES.map((size) => (
        <Popover
          key={size}
          showArrow
          size={size}
          title={`size="${size}"`}
          trigger={
            <Button size="sm" variant="outline">
              {size}
            </Button>
          }
        >
          <p className="text-xs">Popover width adapts to the selected preset scale.</p>
        </Popover>
      ))}
    </div>
  );
}
