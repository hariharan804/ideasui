'use client';

import { RefreshCw, WifiOff } from 'lucide-react';
import { Button, Chip, EmptyState } from '@ideasui/react';

export function ErrorState() {
  return (
    <div className="w-full max-w-xl">
      <EmptyState
        action={
          <>
            <Button color="danger" size="sm">
              <RefreshCw aria-hidden="true" className="size-3.5" />
              Retry request
            </Button>
            <Button size="sm" variant="outline">
              System status
            </Button>
          </>
        }
        className="bg-surface shadow-xs"
        classNames={{
          media: 'bg-danger-subtle text-danger ring-danger/15 size-14 rounded-2xl ring-8',
        }}
        description="We couldn't reach the IdeasUI API server right now. Check your network connection or try again in a moment."
        icon={<WifiOff aria-hidden="true" className="size-6" />}
        role="alert"
        title={
          <span className="inline-flex items-center gap-2">
            Connection interrupted
            <Chip color="danger" size="sm" variant="soft">
              Offline
            </Chip>
          </span>
        }
        variant="bordered"
      />
    </div>
  );
}
