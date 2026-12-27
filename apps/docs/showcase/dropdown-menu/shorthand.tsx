'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, DropdownMenu } from '@ideasui/react';
import { Copy, Download, Pencil, Trash2 } from 'lucide-react';

export function Shorthand(): JSX.Element {
  const [lastAction, setLastAction] = useState('None');

  return (
    <div className="flex flex-wrap items-center gap-4">
      <DropdownMenu
        items={[
          {
            id: 'edit',
            label: 'Edit',
            shortcut: '⌘E',
            startContent: <Pencil className="size-4" />,
          },
          {
            id: 'copy',
            label: 'Duplicate',
            shortcut: '⌘D',
            startContent: <Copy className="size-4" />,
          },
          {
            id: 'export',
            label: 'Export',
            hasSeparatorAfter: true,
            startContent: <Download className="size-4" />,
          },
          {
            id: 'delete',
            label: 'Delete',
            color: 'danger',
            shortcut: '⌫',
            startContent: <Trash2 className="size-4" />,
          },
        ]}
        trigger={<Button variant="solid">Quick Actions</Button>}
        onAction={(key) => setLastAction(String(key))}
      />
      <span className="text-content-muted text-sm">
        Last action: <strong className="text-content-primary">{lastAction}</strong>
      </span>
    </div>
  );
}
