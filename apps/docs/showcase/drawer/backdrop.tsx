'use client';

import { Button, Drawer } from '@ideasui/react';

const BACKDROPS = ['opaque', 'blur', 'transparent'] as const;

export function Backdrop() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {BACKDROPS.map((backdrop) => (
        <Drawer key={backdrop} backdrop={backdrop} placement="end" size="sm">
          <Drawer.Trigger>
            <Button className="capitalize" variant="outline">
              {backdrop}
            </Button>
          </Drawer.Trigger>
          <Drawer.Content>
            <Drawer.Header>
              <Drawer.Title className="capitalize">{backdrop} Backdrop</Drawer.Title>
              <Drawer.Description>Customize overlay scrim visibility.</Drawer.Description>
            </Drawer.Header>
            <Drawer.Body>
              <p className="text-content-secondary text-sm">
                Choose between <code>opaque</code>, <code>blur</code> (default), and{' '}
                <code>transparent</code>.
              </p>
            </Drawer.Body>
          </Drawer.Content>
        </Drawer>
      ))}
    </div>
  );
}
