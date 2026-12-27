'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, Popover, Switch } from '@ideasui/react';

export function Dismissable(): JSX.Element {
  const [isDismissable, setIsDismissable] = useState(false);

  return (
    <div className="flex flex-wrap items-center gap-6">
      <Switch isSelected={isDismissable} onChange={setIsDismissable}>
        isDismissable
      </Switch>
      <Popover
        showArrow
        description={
          isDismissable
            ? 'Clicking outside closes this popover.'
            : 'Clicking outside keeps this popover open. Use Escape or the close button.'
        }
        isDismissable={isDismissable}
        title={isDismissable ? 'Dismissable' : 'Non-Dismissable'}
        trigger={<Button variant="outline">Open Popover</Button>}
      >
        <p className="text-xs">Toggle the switch to compare outside-click dismissal behavior.</p>
      </Popover>
    </div>
  );
}
