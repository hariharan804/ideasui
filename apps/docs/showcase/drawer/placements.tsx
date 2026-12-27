'use client';

import { Button, Drawer } from '@ideasui/react';

const PLACEMENTS = ['start', 'end', 'top', 'bottom'] as const;

export function Placements() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {PLACEMENTS.map((placement) => (
        <Drawer key={placement} placement={placement} size="sm">
          <Drawer.Trigger>
            <Button className="capitalize" variant="outline">
              {placement}
            </Button>
          </Drawer.Trigger>
          <Drawer.Content>
            <Drawer.Header>
              <Drawer.Title className="capitalize">{placement} Drawer</Drawer.Title>
              <Drawer.Description>
                Anchored to the logical <code>{placement}</code> edge of the viewport.
              </Drawer.Description>
            </Drawer.Header>
            <Drawer.Body>
              <p className="text-content-secondary text-sm">
                Logical start and end edges flip automatically under{' '}
                <code>dir=&quot;rtl&quot;</code>.
              </p>
            </Drawer.Body>
          </Drawer.Content>
        </Drawer>
      ))}
    </div>
  );
}
