'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, InputField, Modal, toast } from '@ideasui/react';

export function InModal(): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button variant="solid" onPress={() => setIsOpen(true)}>
        Open Full-Screen Modal
      </Button>
      <Modal
        hasFooterDivider
        hasHeaderDivider
        description="Toasts portal to document.body at z-[100] and float cleanly above full-screen modals."
        footer={
          <div className="flex items-center gap-2">
            <Button variant="ghost" onPress={() => setIsOpen(false)}>
              Close
            </Button>
            <Button
              color="primary"
              onPress={() =>
                toast.success('Settings saved', {
                  description: 'Workspace changes are now live.',
                })
              }
            >
              Save changes
            </Button>
          </div>
        }
        isOpen={isOpen}
        size="full"
        title="Workspace Editor"
        onOpenChange={setIsOpen}
      >
        <div className="flex max-w-xl flex-col gap-5 py-4">
          <InputField defaultValue="IdeasUI Studio" label="Workspace name" variant="outline" />
          <InputField defaultValue="Tiruvannamalai" label="Primary region" variant="outline" />
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <Button
              color="success"
              size="sm"
              variant="soft"
              onPress={() =>
                toast.success('Draft saved', {
                  description: 'All changes synced automatically.',
                })
              }
            >
              Trigger Success
            </Button>
            <Button
              color="warning"
              size="sm"
              variant="soft"
              onPress={() =>
                toast.warning('Unsaved edits', {
                  description: 'Remember to publish before closing.',
                })
              }
            >
              Trigger Warning
            </Button>
            <Button
              color="danger"
              size="sm"
              variant="soft"
              onPress={() =>
                toast.error('Validation failed', {
                  description: 'Check required workspace fields.',
                })
              }
            >
              Trigger Error
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
