'use client';

import type { JSX } from 'react';

import { Button, Tooltip } from '@ideasui/react';

const PLACEMENTS = [
  'top start',
  'top',
  'top end',
  'start',
  'end',
  'bottom start',
  'bottom',
  'bottom end',
] as const;

export function Placements(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {PLACEMENTS.map((placement) => (
        <Tooltip key={placement} content={`placement="${placement}"`} placement={placement}>
          <Button size="sm" variant="outline">
            {placement}
          </Button>
        </Tooltip>
      ))}
    </div>
  );
}
