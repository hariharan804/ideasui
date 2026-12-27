'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, Modal, Switch } from '@ideasui/react';

export function NonDismissable(): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);
  const [isDismissable, setIsDismissable] = useState(false);
  const [isKeyboardDismissDisabled, setIsKeyboardDismissDisabled] = useState(true);

  return (
    <div className="flex flex-wrap items-center gap-4">
      <Switch isSelected={isDismissable} onChange={setIsDismissable}>
        isDismissable
      </Switch>
      <Switch isSelected={isKeyboardDismissDisabled} onChange={setIsKeyboardDismissDisabled}>
        isKeyboardDismissDisabled
      </Switch>
      <Button variant="solid" onPress={() => setIsOpen(true)}>
        Open Modal
      </Button>
      <Modal
        description={
          isDismissable
            ? 'Clicking the backdrop outside this dialog will close it.'
            : 'Clicking the backdrop outside this dialog will not close it.'
        }
        footer={
          <>
            <Button variant="ghost" onPress={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button variant="solid" onPress={() => setIsOpen(false)}>
              Confirm
            </Button>
          </>
        }
        isDismissable={isDismissable}
        isKeyboardDismissDisabled={isKeyboardDismissDisabled}
        isOpen={isOpen}
        title={isDismissable ? 'Dismissable Modal' : 'Non-Dismissable Modal'}
        onOpenChange={setIsOpen}
      >
        <p>
          Try clicking the dimmed overlay or pressing{' '}
          <code className="bg-surface-muted rounded px-1.5 py-0.5 text-xs">Escape</code>. Escape
          dismissal is currently{' '}
          <strong>{isKeyboardDismissDisabled ? 'disabled' : 'enabled'}</strong>.
        </p>
      </Modal>
    </div>
  );
}
