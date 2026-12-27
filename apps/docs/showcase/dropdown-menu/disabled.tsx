'use client';

import type { JSX } from 'react';

import { Button, DropdownMenu } from '@ideasui/react';

export function Disabled(): JSX.Element {
  return (
    <DropdownMenu
      items={[
        { id: 'open', label: 'Open project' },
        { id: 'deploy', label: 'Deploy to production', isDisabled: true },
        { id: 'archive', label: 'Archive', isDisabled: true, hasSeparatorAfter: true },
        { id: 'delete', label: 'Delete', color: 'danger' },
      ]}
      trigger={<Button variant="outline">Project Options</Button>}
    />
  );
}
