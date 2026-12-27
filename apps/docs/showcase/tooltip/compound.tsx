'use client';

import type { JSX } from 'react';

import { Button, Tooltip } from '@ideasui/react';

export function Compound(): JSX.Element {
  return (
    <Tooltip closeDelay={100} delay={150}>
      <Tooltip.Trigger>
        <Button variant="outline">Compound Tooltip</Button>
      </Tooltip.Trigger>
      <Tooltip.Content color="default" placement="bottom" size="md">
        <Tooltip.Arrow />
        <span>Composed with Trigger, Content, and Arrow slots.</span>
      </Tooltip.Content>
    </Tooltip>
  );
}
