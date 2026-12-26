'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, Modal } from '@ideasui/react';

export function Default(): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button variant="solid" onPress={() => setIsOpen(true)}>
        Open Modal
      </Button>
      <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
        <Modal.Header hasDivider>
          <Modal.Title>Welcome to IdeasUI</Modal.Title>
          <Modal.Description>Built on React Aria and @ideasui/overlay.</Modal.Description>
        </Modal.Header>
        <Modal.Body>
          Focus is automatically trapped inside the dialog and restored to the trigger button when
          closed.
        </Modal.Body>
        <Modal.Footer hasDivider justify="end">
          <Button variant="ghost" onPress={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button variant="solid" onPress={() => setIsOpen(false)}>
            Got it
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
