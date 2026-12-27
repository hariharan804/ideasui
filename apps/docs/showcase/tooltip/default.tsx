'use client';

import type { JSX } from 'react';

import { Button, Tooltip } from '@ideasui/react';
import { Copy } from 'lucide-react';

export function Default(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Tooltip content="Copy link to clipboard">
        <Button isIconOnly aria-label="Copy link" variant="outline">
          <Copy className="size-4" />
        </Button>
      </Tooltip>
      <Tooltip content="Saves draft automatically every 30s">
        <Button variant="solid">Save Draft</Button>
      </Tooltip>
    </div>
  );
}
