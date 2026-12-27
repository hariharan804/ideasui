'use client';

import { Avatar, Button, Chip, Divider, Drawer } from '@ideasui/react';

export function UserProfile() {
  return (
    <Drawer placement="end" size="sm">
      <Drawer.Trigger>
        <Button variant="outline">View Profile</Button>
      </Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Header>
          <Drawer.Title>Member Profile</Drawer.Title>
          <Drawer.Description>Workspace permissions and contact info.</Drawer.Description>
        </Drawer.Header>
        <Drawer.Body>
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3.5">
              <Avatar name="Hariharan" size="lg" />
              <div>
                <p className="text-content-primary text-base font-semibold">Hariharan</p>
                <p className="text-content-muted text-xs">Design Lead • Tiruvannamalai</p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <Chip color="success" size="sm" variant="soft">
                    Active
                  </Chip>
                  <Chip color="primary" size="sm" variant="soft">
                    Admin
                  </Chip>
                </div>
              </div>
            </div>

            <Divider />

            <dl className="flex flex-col gap-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-content-muted">Email</dt>
                <dd className="text-content-primary font-medium">hari@ideasui.com</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-content-muted">Location</dt>
                <dd className="text-content-primary font-medium">Tiruvannamalai</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-content-muted">Collaborator</dt>
                <dd className="text-content-primary font-medium">Lavanya (Chennai)</dd>
              </div>
            </dl>
          </div>
        </Drawer.Body>
        <Drawer.Footer>
          <Button color="primary" size="sm">
            Send message
          </Button>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer>
  );
}
