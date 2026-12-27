'use client';

import type { JSX } from 'react';

import { Button, Tooltip } from '@ideasui/react';

export function Delays(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Tooltip closeDelay={0} content="Opens instantly" delay={0}>
        <Button variant="outline">Instant (0ms)</Button>
      </Tooltip>
      <Tooltip closeDelay={150} content="Default 300ms hover delay" delay={300}>
        <Button variant="outline">Default (300ms)</Button>
      </Tooltip>
      <Tooltip closeDelay={300} content="Opens after 700ms" delay={700}>
        <Button variant="outline">Slow (700ms)</Button>
      </Tooltip>
    </div>
  );
}
