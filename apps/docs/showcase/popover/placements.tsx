'use client';

import type { JSX } from 'react';

import { Button, Popover } from '@ideasui/react';

const PLACEMENTS = ['top', 'bottom', 'start', 'end', 'bottom start', 'bottom end'] as const;

export function Placements(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {PLACEMENTS.map((placement) => (
        <Popover
          key={placement}
          showArrow
          placement={placement}
          size="xs"
          title={`placement="${placement}"`}
          trigger={
            <Button size="sm" variant="outline">
              {placement}
            </Button>
          }
        >
          <p className="text-xs">Auto-flips when viewport space is limited.</p>
        </Popover>
      ))}
    </div>
  );
}
