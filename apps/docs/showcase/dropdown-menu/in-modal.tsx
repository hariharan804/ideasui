'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, DropdownMenu, Modal } from '@ideasui/react';
import { Copy, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';

export function InModal(): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button variant="solid" onPress={() => setIsOpen(true)}>
        Open Modal with Menu
      </Button>
      <Modal
        hasFooterDivider
        hasHeaderDivider
        description="DropdownMenu stacks cleanly above Modal dialogs without closing them."
        footer={
          <Button variant="ghost" onPress={() => setIsOpen(false)}>
            Close
          </Button>
        }
        isOpen={isOpen}
        title="Manage collaborator"
        onOpenChange={setIsOpen}
      >
        <div className="flex items-center justify-between gap-4 py-2">
          <div>
            <p className="text-content-primary text-sm font-medium">Hariharan</p>
            <p className="text-content-muted text-xs">hari@company.com</p>
          </div>
          <DropdownMenu
            items={[
              {
                id: 'edit',
                label: 'Edit role',
                startContent: <Pencil className="size-4" />,
              },
              {
                id: 'copy',
                label: 'Copy email',
                hasSeparatorAfter: true,
                startContent: <Copy className="size-4" />,
              },
              {
                id: 'remove',
                label: 'Remove member',
                color: 'danger',
                startContent: <Trash2 className="size-4" />,
              },
            ]}
            placement="bottom end"
            trigger={
              <Button isIconOnly aria-label="Member actions" size="sm" variant="ghost">
                <MoreHorizontal className="size-4" />
              </Button>
            }
          />
        </div>
      </Modal>
    </>
  );
}
