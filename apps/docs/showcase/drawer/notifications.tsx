'use client';

import { useState } from 'react';
import { Bell } from 'lucide-react';
import { Alert, Button, Chip, Drawer } from '@ideasui/react';

export function Notifications() {
  const [unread, setUnread] = useState(2);

  return (
    <Drawer placement="end" size="sm">
      <Drawer.Trigger>
        <Button variant="outline">
          <Bell aria-hidden="true" className="size-4" />
          Notifications
          {unread > 0 ? (
            <Chip color="danger" size="sm" variant="soft">
              {unread}
            </Chip>
          ) : null}
        </Button>
      </Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Header>
          <div className="flex items-center gap-2">
            <Drawer.Title>Notifications</Drawer.Title>
            {unread > 0 ? (
              <Chip color="primary" size="sm" variant="soft">
                {unread} unread
              </Chip>
            ) : null}
          </div>
          <Drawer.Description>Latest updates from your IdeasUI workspace.</Drawer.Description>
        </Drawer.Header>
        <Drawer.Body>
          <div className="flex flex-col gap-3">
            <Alert
              description="Production v2.4.0 succeeded with zero errors."
              size="sm"
              status="success"
              title="Deployment complete"
              variant="soft"
            />
            <Alert
              description="Lavanya requested your review on table pinned columns."
              size="sm"
              status="info"
              title="Review requested"
              variant="bordered"
            />
          </div>
        </Drawer.Body>
        <Drawer.Footer>
          <Button size="sm" variant="ghost" onPress={() => setUnread(0)}>
            Mark all as read
          </Button>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer>
  );
}
