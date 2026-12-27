'use client';

import { CheckCircle2, Settings2 } from 'lucide-react';
import { Button, Chip, EmptyState } from '@ideasui/react';

export function InboxZero() {
  return (
    <div className="w-full max-w-xl">
      <EmptyState
        action={
          <Button size="sm" variant="outline">
            <Settings2 aria-hidden="true" className="size-3.5" />
            Notification preferences
          </Button>
        }
        className="shadow-xs"
        classNames={{
          media: 'bg-success-subtle text-success ring-success/15 size-14 rounded-2xl ring-8',
        }}
        description="You've reviewed every update from your team today. New mentions and pull request reviews will appear here."
        icon={<CheckCircle2 aria-hidden="true" className="size-6" />}
        title={
          <span className="inline-flex items-center gap-2">
            You&apos;re all caught up
            <Chip color="success" size="sm" variant="soft">
              Inbox Zero
            </Chip>
          </span>
        }
        variant="surface"
      />
    </div>
  );
}
