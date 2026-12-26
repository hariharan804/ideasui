'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, Modal } from '@ideasui/react';

export function Shorthand(): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button variant="outline" onPress={() => setIsOpen(true)}>
        Open Shorthand Modal
      </Button>
      <Modal
        hasFooterDivider
        hasHeaderDivider
        description="Single component shorthand props with automatic Header, Body, and Footer slots."
        footer={
          <>
            <Button variant="ghost" onPress={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button variant="solid" onPress={() => setIsOpen(false)}>
              Save changes
            </Button>
          </>
        }
        isOpen={isOpen}
        title="Update profile"
        onOpenChange={setIsOpen}
      >
        Pass title, description, and footer directly to &lt;Modal /&gt; without nesting
        sub-components.
      </Modal>
    </>
  );
}
