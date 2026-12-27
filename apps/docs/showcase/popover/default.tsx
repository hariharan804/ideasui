'use client';

import type { JSX } from 'react';

import { Button, Popover } from '@ideasui/react';

export function Default(): JSX.Element {
  return (
    <Popover>
      <Popover.Trigger>
        <Button variant="outline">Open Popover</Button>
      </Popover.Trigger>
      <Popover.Content>
        <Popover.Arrow />
        <Popover.CloseButton />
        <Popover.Header hasDivider>
          <Popover.Title>Workspace Info</Popover.Title>
          <Popover.Description>Shared settings for your team.</Popover.Description>
        </Popover.Header>
        <Popover.Body>
          <p>Everything syncs in real time across connected devices.</p>
        </Popover.Body>
      </Popover.Content>
    </Popover>
  );
}
