'use client';

import { Lock } from 'lucide-react';
import { Button, EmptyState } from '@ideasui/react';

export function SlotPropsDemo() {
  return (
    <div className="w-full max-w-xl">
      <EmptyState
        action={<Button size="sm">Request access</Button>}
        description="Customize any internal slot directly in shorthand mode via slotProps and classNames."
        icon={<Lock aria-hidden="true" className="size-5" />}
        slotProps={{
          media: { className: 'bg-warning-subtle text-warning ring-warning/15 ring-4' },
          title: { className: 'text-lg font-bold tracking-tight', id: 'restricted-title' },
          description: { className: 'text-content-secondary max-w-sm' },
          actions: { className: 'pt-1' },
        }}
        title="Restricted workspace"
        variant="surface"
      />
    </div>
  );
}
