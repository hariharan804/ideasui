'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, InputField, Modal, Select } from '@ideasui/react';

const ROLES = [
  { id: 'admin', label: 'Admin' },
  { id: 'editor', label: 'Editor' },
  { id: 'viewer', label: 'Viewer' },
];

export function Form(): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button variant="solid" onPress={() => setIsOpen(true)}>
        Invite Member
      </Button>
      <Modal
        hasFooterDivider
        hasHeaderDivider
        description="Send an invitation with role-based permissions."
        footer={
          <>
            <Button variant="ghost" onPress={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button variant="solid" onPress={() => setIsOpen(false)}>
              Send Invite
            </Button>
          </>
        }
        isOpen={isOpen}
        title="Invite team member"
        onOpenChange={setIsOpen}
      >
        <div className="flex flex-col gap-4">
          <InputField label="Email address" placeholder="teammate@company.com" type="email" />
          <Select defaultSelectedKey="editor" items={ROLES} label="Role" />
        </div>
      </Modal>
    </>
  );
}
