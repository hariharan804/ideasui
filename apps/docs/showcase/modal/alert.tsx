'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, Modal } from '@ideasui/react';

export function Alert(): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button color="danger" variant="soft" onPress={() => setIsOpen(true)}>
        Delete Project
      </Button>
      <Modal
        hideCloseButton
        backdrop="blur"
        description="This action cannot be undone and permanently removes all deployments."
        footer={
          <>
            <Button variant="ghost" onPress={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button color="danger" variant="solid" onPress={() => setIsOpen(false)}>
              Delete permanently
            </Button>
          </>
        }
        isDismissable={false}
        isOpen={isOpen}
        role="alertdialog"
        size="sm"
        title="Delete project?"
        onOpenChange={setIsOpen}
      />
    </>
  );
}
