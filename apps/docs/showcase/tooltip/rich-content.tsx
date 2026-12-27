'use client';

import type { JSX } from 'react';

import { Button, Tooltip } from '@ideasui/react';

export function RichContent(): JSX.Element {
  return (
    <Tooltip
      content={
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-semibold">Quick Search</span>
            <kbd className="bg-surface/20 rounded px-1.5 py-0.5 font-mono text-[10px]">⌘K</kbd>
          </div>
          <span className="text-[11px] opacity-85">Jump to any component, token, or guide.</span>
        </div>
      }
      size="lg"
    >
      <Button variant="solid">Search Docs</Button>
    </Tooltip>
  );
}
