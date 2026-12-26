'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, DropdownMenu } from '@ideasui/react';

export function SelectionMulti(): JSX.Element {
  const [selected, setSelected] = useState<'all' | Set<string | number>>(
    new Set(['status', 'owner']),
  );
  const summary = selected === 'all' ? 'All' : [...selected].join(', ') || 'None';

  return (
    <div className="flex flex-wrap items-center gap-4">
      <DropdownMenu
        selectedKeys={selected}
        selectionMode="multiple"
        onSelectionChange={setSelected}
      >
        <DropdownMenu.Trigger>
          <Button variant="outline">Visible Columns</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Toggle columns">
          <DropdownMenu.Item id="status">Status</DropdownMenu.Item>
          <DropdownMenu.Item id="owner">Owner</DropdownMenu.Item>
          <DropdownMenu.Item id="updated">Last Updated</DropdownMenu.Item>
          <DropdownMenu.Item id="priority">Priority</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>
      <span className="text-content-muted text-sm">
        Showing: <strong className="text-content-primary">{summary}</strong>
      </span>
    </div>
  );
}
