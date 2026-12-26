'use client';

import type { JSX } from 'react';

import { Button, DropdownMenu } from '@ideasui/react';
import { FilePlus, FolderPlus, Share2, Trash2 } from 'lucide-react';

export function IconsShortcuts(): JSX.Element {
  return (
    <DropdownMenu>
      <DropdownMenu.Trigger>
        <Button variant="outline">Create</Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content aria-label="Create menu" className="min-w-[16rem]">
        <DropdownMenu.Item
          description="Start from a blank canvas"
          id="file"
          shortcut="⌘N"
          startContent={<FilePlus className="size-4" />}
        >
          New File
        </DropdownMenu.Item>
        <DropdownMenu.Item
          description="Organize project assets"
          id="folder"
          shortcut="⇧⌘N"
          startContent={<FolderPlus className="size-4" />}
        >
          New Folder
        </DropdownMenu.Item>
        <DropdownMenu.Item
          description="Invite collaborators via link"
          id="share"
          shortcut="⌘S"
          startContent={<Share2 className="size-4" />}
        >
          Share Project
        </DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item
          color="danger"
          description="Moves item to trash for 30 days"
          id="delete"
          shortcut="⌫"
          startContent={<Trash2 className="size-4" />}
        >
          Delete
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}
