'use client';

import { Button, Drawer } from '@ideasui/react';

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl', 'full'] as const;

export function Sizes() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {SIZES.map((size) => (
        <Drawer key={size} placement="end" size={size}>
          <Drawer.Trigger>
            <Button className="uppercase" size="sm" variant="outline">
              {size}
            </Button>
          </Drawer.Trigger>
          <Drawer.Content>
            <Drawer.Header>
              <Drawer.Title>Size: {size.toUpperCase()}</Drawer.Title>
              <Drawer.Description>Responsive slide-over width preset.</Drawer.Description>
            </Drawer.Header>
            <Drawer.Body>
              <p className="text-content-secondary text-sm">
                Adjust width (or height for top/bottom placements) using the <code>size</code> prop.
              </p>
            </Drawer.Body>
          </Drawer.Content>
        </Drawer>
      ))}
    </div>
  );
}
