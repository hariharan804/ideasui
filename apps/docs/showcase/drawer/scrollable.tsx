'use client';

import { Button, Drawer } from '@ideasui/react';

const ITEMS = Array.from({ length: 18 }, (_, i) => ({
  id: i + 1,
  title: `Activity event #${i + 1}`,
  meta: `${i + 2} minutes ago`,
}));

export function Scrollable() {
  return (
    <Drawer placement="end" size="md">
      <Drawer.Trigger>
        <Button variant="outline">View Activity Log</Button>
      </Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Header>
          <Drawer.Title>Activity Log</Drawer.Title>
          <Drawer.Description>Header and footer stay pinned while body scrolls.</Drawer.Description>
        </Drawer.Header>
        <Drawer.Body>
          <ul className="divide-border-base divide-y">
            {ITEMS.map((item) => (
              <li key={item.id} className="flex items-center justify-between py-3 text-sm">
                <span className="text-content-primary font-medium">{item.title}</span>
                <span className="text-content-muted text-xs">{item.meta}</span>
              </li>
            ))}
          </ul>
        </Drawer.Body>
        <Drawer.Footer>
          <Button size="sm" variant="outline">
            Export CSV
          </Button>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer>
  );
}
