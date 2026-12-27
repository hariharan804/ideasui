'use client';

import { useState } from 'react';
import { Button, Drawer } from '@ideasui/react';

export function Controlled() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex items-center gap-3">
      <Button onPress={() => setIsOpen(true)}>Open controlled drawer</Button>
      <span className="text-content-muted text-xs">State: {isOpen ? 'open' : 'closed'}</span>

      <Drawer isOpen={isOpen} placement="end" size="sm" onOpenChange={setIsOpen}>
        <Drawer.Content>
          <Drawer.Header>
            <Drawer.Title>Controlled Drawer</Drawer.Title>
            <Drawer.Description>Managed externally with React state.</Drawer.Description>
          </Drawer.Header>
          <Drawer.Body>
            <p className="text-content-secondary text-sm">
              Press Escape, click outside, or use the button below to close.
            </p>
          </Drawer.Body>
          <Drawer.Footer>
            <Button size="sm" variant="outline" onPress={() => setIsOpen(false)}>
              Done
            </Button>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer>
    </div>
  );
}
