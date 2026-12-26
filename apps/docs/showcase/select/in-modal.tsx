'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, InputField, Modal, Select } from '@ideasui/react';

const ROLES = [
  { id: 'admin', label: 'Admin' },
  { id: 'editor', label: 'Editor' },
  { id: 'viewer', label: 'Viewer' },
];

const TEAMS = [
  { id: 'design', label: 'Design Systems' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'platform', label: 'Platform' },
];

export function InModal(): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button variant="solid" onPress={() => setIsOpen(true)}>
        Open Select in Modal
      </Button>
      <Modal
        hasFooterDivider
        hasHeaderDivider
        description="Select overlays stack cleanly above Modal dialogs via @ideasui/overlay."
        footer={
          <>
            <Button variant="ghost" onPress={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button variant="solid" onPress={() => setIsOpen(false)}>
              Save Member
            </Button>
          </>
        }
        isDismissable={false}
        isOpen={isOpen}
        title="Add team member"
        onOpenChange={setIsOpen}
      >
        <div className="flex flex-col gap-4">
          <InputField label="Email address" placeholder="teammate@company.com" type="email" />
          <Select defaultSelectedKey="editor" items={ROLES} label="Role" />
          <Select
            defaultSelectedKeys={['design']}
            items={TEAMS}
            label="Teams"
            selectionMode="multiple"
          />
        </div>
      </Modal>
    </>
  );
}
