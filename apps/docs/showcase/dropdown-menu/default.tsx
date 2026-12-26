'use client';

import type { JSX } from 'react';

import { Button, DropdownMenu } from '@ideasui/react';
import { Copy, Pencil, Trash2 } from 'lucide-react';

export function Default(): JSX.Element {
  return (
    <DropdownMenu>
      <DropdownMenu.Trigger>
        <Button variant="outline">Actions</Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content aria-label="Item actions">
        <DropdownMenu.Item id="edit" startContent={<Pencil className="size-4" />}>
          Edit
        </DropdownMenu.Item>
        <DropdownMenu.Item id="copy" startContent={<Copy className="size-4" />}>
          Duplicate
        </DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item color="danger" id="delete" startContent={<Trash2 className="size-4" />}>
          Delete
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}
