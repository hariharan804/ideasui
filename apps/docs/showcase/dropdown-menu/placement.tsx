'use client';

import type { JSX } from 'react';

import { Button, DropdownMenu } from '@ideasui/react';

const PLACEMENTS = ['bottom start', 'bottom end', 'top start', 'top end'] as const;

export function Placement(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {PLACEMENTS.map((placement) => (
        <DropdownMenu
          key={placement}
          items={[
            { id: 'view', label: 'View details' },
            { id: 'edit', label: 'Edit settings' },
            { id: 'delete', label: 'Delete', color: 'danger' },
          ]}
          placement={placement}
          trigger={
            <Button size="sm" variant="outline">
              {placement}
            </Button>
          }
        />
      ))}
    </div>
  );
}
