'use client';

import { Button, Drawer } from '@ideasui/react';

export function Default() {
  return (
    <Drawer placement="end" size="md">
      <Drawer.Trigger>
        <Button>Open Drawer</Button>
      </Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Header>
          <Drawer.Title>Workspace Details</Drawer.Title>
          <Drawer.Description>
            Review team permissions, billing status, and connected integrations.
          </Drawer.Description>
        </Drawer.Header>
        <Drawer.Body>
          <p className="text-content-secondary text-sm leading-relaxed">
            Drawers keep users oriented to the page underneath while focusing on secondary forms,
            filters, or inspection panels.
          </p>
        </Drawer.Body>
        <Drawer.Footer>
          <Drawer.CloseButton
            aria-label="Cancel"
            className="border-border-base h-9 w-auto rounded-lg border px-3 text-xs font-medium"
          >
            Cancel
          </Drawer.CloseButton>
          <Button color="primary" size="sm">
            Save changes
          </Button>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer>
  );
}
