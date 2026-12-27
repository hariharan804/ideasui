'use client';

import type { JSX, Key } from 'react';

import { useState } from 'react';
import { Button, DropdownMenu, Text } from '@ideasui/react';
import { Copy, Edit, MoreHorizontal, MoreVertical, Share2, Trash2 } from 'lucide-react';

export function IconTrigger(): JSX.Element {
  const [lastAction, setLastAction] = useState<string>('None');

  const handleAction = (key: Key): void => {
    setLastAction(String(key));
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-6">
        <DropdownMenu>
          <DropdownMenu.Trigger>
            <Button isIconOnly aria-label="More actions" size="sm" variant="ghost">
              <MoreVertical className="size-4" />
            </Button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Content aria-label="Vertical actions menu" placement="bottom end">
            <DropdownMenu.Item
              id="edit"
              shortcut="⌘E"
              startContent={<Edit className="size-4" />}
              onAction={() => handleAction('Edit')}
            >
              Edit
            </DropdownMenu.Item>
            <DropdownMenu.Item
              id="duplicate"
              shortcut="⌘D"
              startContent={<Copy className="size-4" />}
              onAction={() => handleAction('Duplicate')}
            >
              Duplicate
            </DropdownMenu.Item>
            <DropdownMenu.Item
              id="share"
              startContent={<Share2 className="size-4" />}
              onAction={() => handleAction('Share')}
            >
              Share
            </DropdownMenu.Item>
            <DropdownMenu.Separator />
            <DropdownMenu.Item
              color="danger"
              id="delete"
              shortcut="⌫"
              startContent={<Trash2 className="size-4" />}
              onAction={() => handleAction('Delete')}
            >
              Delete
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu>

        <DropdownMenu
          items={[
            {
              id: 'edit',
              label: 'Edit',
              shortcut: '⌘E',
              startContent: <Edit className="size-4" />,
            },
            {
              id: 'duplicate',
              label: 'Duplicate',
              shortcut: '⌘D',
              startContent: <Copy className="size-4" />,
            },
            {
              id: 'delete',
              label: 'Delete',
              color: 'danger',
              startContent: <Trash2 className="size-4" />,
            },
          ]}
          placement="bottom end"
          trigger={
            <Button isIconOnly aria-label="More options" size="sm" variant="outline">
              <MoreHorizontal className="size-4" />
            </Button>
          }
          onAction={handleAction}
        />
      </div>

      <Text color="secondary" size="xs">
        Last action: <strong className="text-content-primary">{lastAction}</strong>
      </Text>
    </div>
  );
}
