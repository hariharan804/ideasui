'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, InputField, Popover } from '@ideasui/react';

export function Shorthand(): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover
      hasFooterDivider
      hasHeaderDivider
      showArrow
      description="Update the display name shown across your workspace."
      footer={
        <>
          <Button size="sm" variant="ghost" onPress={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button size="sm" variant="solid" onPress={() => setIsOpen(false)}>
            Save
          </Button>
        </>
      }
      isOpen={isOpen}
      title="Rename item"
      trigger={<Button variant="solid">Quick Edit</Button>}
      onOpenChange={setIsOpen}
    >
      <InputField label="Name" placeholder="Design System" size="sm" />
    </Popover>
  );
}
