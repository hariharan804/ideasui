'use client';

import type { JSX } from 'react';

import { Button, DropdownMenu } from '@ideasui/react';

const SIZES = ['sm', 'md', 'lg'] as const;

export function Sizes(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {SIZES.map((size) => (
        <DropdownMenu
          key={size}
          items={[
            { id: 'edit', label: 'Edit item' },
            { id: 'duplicate', label: 'Duplicate' },
            { id: 'delete', label: 'Delete', color: 'danger' },
          ]}
          size={size}
          trigger={
            <Button size={size} variant="outline">
              size=&quot;{size}&quot;
            </Button>
          }
        />
      ))}
    </div>
  );
}
