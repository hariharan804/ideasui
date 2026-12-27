'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, Modal, Popover } from '@ideasui/react';

export function InModal(): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button variant="solid" onPress={() => setIsOpen(true)}>
        Open Modal with Popover
      </Button>
      <Modal
        hasFooterDivider
        hasHeaderDivider
        description="Popover stacks cleanly above Modal dialogs without closing them."
        footer={
          <Button variant="ghost" onPress={() => setIsOpen(false)}>
            Close
          </Button>
        }
        isOpen={isOpen}
        title="Deployment settings"
        onOpenChange={setIsOpen}
      >
        <div className="flex items-center justify-between gap-4 py-2">
          <span className="text-content-primary text-sm font-medium">Preview environment</span>
          <Popover
            showArrow
            placement="top end"
            size="xs"
            title="Environment info"
            trigger={
              <Button size="sm" variant="outline">
                Details
              </Button>
            }
          >
            <p className="text-xs">Auto-deployed from pull requests with isolated databases.</p>
          </Popover>
        </div>
      </Modal>
    </>
  );
}
