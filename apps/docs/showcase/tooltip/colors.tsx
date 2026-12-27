'use client';

import type { JSX } from 'react';

import { Button, Tooltip } from '@ideasui/react';

const COLORS = ['default', 'primary', 'secondary', 'success', 'warning', 'danger', 'info'] as const;

export function Colors(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {COLORS.map((color) => (
        <Tooltip key={color} color={color} content={`color="${color}"`}>
          <Button size="sm" variant="outline">
            {color}
          </Button>
        </Tooltip>
      ))}
    </div>
  );
}
