'use client';

import type { JSX } from 'react';

import { Button, Popover } from '@ideasui/react';

export function Arrow(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Popover
        showArrow
        size="xs"
        title="With Arrow"
        trigger={<Button variant="outline">With Arrow</Button>}
      >
        <p className="text-xs">Directional pointer arrow aligns with the trigger edge.</p>
      </Popover>
      <Popover
        showArrow={false}
        size="xs"
        title="Without Arrow"
        trigger={<Button variant="outline">Without Arrow</Button>}
      >
        <p className="text-xs">Clean floating surface without an arrow indicator.</p>
      </Popover>
    </div>
  );
}
