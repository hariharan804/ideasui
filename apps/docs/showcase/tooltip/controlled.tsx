'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, Switch, Tooltip } from '@ideasui/react';

export function Controlled(): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-wrap items-center gap-6">
      <Switch isSelected={isOpen} onChange={setIsOpen}>
        Show Tooltip
      </Switch>
      <Tooltip content="Controlled via isOpen prop" isOpen={isOpen} onOpenChange={setIsOpen}>
        <Button variant="outline">Controlled Target</Button>
      </Tooltip>
    </div>
  );
}
