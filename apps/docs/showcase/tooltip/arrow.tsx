'use client';

import type { JSX } from 'react';

import { Button, Tooltip } from '@ideasui/react';

export function Arrow(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Tooltip showArrow content="With directional arrow">
        <Button variant="outline">With Arrow</Button>
      </Tooltip>
      <Tooltip content="Clean surface without arrow" showArrow={false}>
        <Button variant="outline">Without Arrow</Button>
      </Tooltip>
    </div>
  );
}
