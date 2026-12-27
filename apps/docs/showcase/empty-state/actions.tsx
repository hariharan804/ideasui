'use client';

import { Plus, UserPlus } from 'lucide-react';
import { Avatar, AvatarGroup, Button, EmptyState } from '@ideasui/react';

export function Actions() {
  return (
    <div className="w-full max-w-xl">
      <EmptyState
        action={
          <>
            <Button color="primary">
              <UserPlus aria-hidden="true" className="size-4" />
              Invite team
            </Button>
            <Button variant="outline">
              <Plus aria-hidden="true" className="size-4" />
              Copy invite link
            </Button>
          </>
        }
        className="shadow-xs"
        description="Collaborate with Hariharan, Lavanya, and your team on shared design tokens and live component previews."
        icon={
          <AvatarGroup max={3} size="sm">
            <Avatar name="Hariharan" />
            <Avatar name="Lavanya" />
            <Avatar name="Yuva" />
          </AvatarGroup>
        }
        mediaVariant="default"
        title="Build faster together"
        variant="surface"
      />
    </div>
  );
}
