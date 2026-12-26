'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, DropdownMenu } from '@ideasui/react';

export function SelectionSingle(): JSX.Element {
  const [selected, setSelected] = useState<'all' | Set<string | number>>(new Set(['system']));
  const current = selected === 'all' ? 'All' : [...selected].join(', ');

  return (
    <div className="flex flex-wrap items-center gap-4">
      <DropdownMenu selectedKeys={selected} selectionMode="single" onSelectionChange={setSelected}>
        <DropdownMenu.Trigger>
          <Button variant="outline">Theme: {current}</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Select theme">
          <DropdownMenu.Item id="light">Light</DropdownMenu.Item>
          <DropdownMenu.Item id="dark">Dark</DropdownMenu.Item>
          <DropdownMenu.Item id="system">System</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>
    </div>
  );
}
