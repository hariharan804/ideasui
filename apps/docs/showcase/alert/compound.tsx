'use client';

import { Alert, Avatar, Button, Chip } from '@ideasui/react';

export function Compound() {
  return (
    <div className="w-full max-w-2xl">
      <Alert className="shadow-xs" status="info" variant="bordered">
        <Alert.Icon />
        <Alert.Content>
          <div className="flex flex-wrap items-center gap-2">
            <Alert.Title>Team invitations sent</Alert.Title>
            <Chip color="primary" size="sm" variant="soft">
              2 Pending
            </Chip>
          </div>
          <Alert.Description className="flex flex-wrap items-center gap-2 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <Avatar name="Hariharan" size="xs" />
              Hariharan
            </span>
            <span>and</span>
            <span className="inline-flex items-center gap-1.5">
              <Avatar name="Lavanya" size="xs" />
              Lavanya
            </span>
            <span>have been invited to collaborate.</span>
          </Alert.Description>
        </Alert.Content>
        <Alert.Action>
          <Button size="sm" variant="outline">
            Manage
          </Button>
        </Alert.Action>
        <Alert.CloseButton aria-label="Dismiss invitation alert" />
      </Alert>
    </div>
  );
}
