'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, Popover, Switch } from '@ideasui/react';

export function Controlled(): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-wrap items-center gap-6">
      <Switch isSelected={isOpen} onChange={setIsOpen}>
        Popover Open
      </Switch>
      <Popover
        showArrow
        isOpen={isOpen}
        size="xs"
        title="Controlled Popover"
        trigger={<Button variant="outline">Anchor</Button>}
        onOpenChange={setIsOpen}
      >
        <p className="text-xs">Synced with external state via isOpen & onOpenChange.</p>
      </Popover>
    </div>
  );
}
