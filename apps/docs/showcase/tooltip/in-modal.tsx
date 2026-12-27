'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, Modal, Tooltip } from '@ideasui/react';
import { HelpCircle } from 'lucide-react';

export function InModal(): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button variant="solid" onPress={() => setIsOpen(true)}>
        Open Modal with Tooltip
      </Button>
      <Modal
        hasFooterDivider
        hasHeaderDivider
        description="Tooltip renders at z-[80], cleanly above Modal dialogs (z-[70])."
        footer={
          <Button variant="ghost" onPress={() => setIsOpen(false)}>
            Close
          </Button>
        }
        isOpen={isOpen}
        title="API Settings"
        onOpenChange={setIsOpen}
      >
        <div className="flex items-center justify-between gap-4 py-2">
          <span className="text-content-primary text-sm font-medium">Webhook secret rotation</span>
          <Tooltip content="Rotates your signing secret with a 24-hour grace period.">
            <Button isIconOnly aria-label="Learn about secret rotation" size="sm" variant="ghost">
              <HelpCircle className="size-4" />
            </Button>
          </Tooltip>
        </div>
      </Modal>
    </>
  );
}
