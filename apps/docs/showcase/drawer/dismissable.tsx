'use client';

import { useState } from 'react';
import { Lock, ShieldAlert, Unlock } from 'lucide-react';
import { Alert, Button, Chip, Drawer, Switch, Text } from '@ideasui/react';

export function Dismissable() {
  const [isDismissable, setIsDismissable] = useState(false);
  const [isKeyboardDismissDisabled, setIsKeyboardDismissDisabled] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex w-full max-w-md flex-col items-start gap-4">
      <div className="border-border-base bg-surface flex w-full flex-col gap-3 rounded-2xl border p-4 shadow-xs">
        <Switch isSelected={isDismissable} onChange={setIsDismissable}>
          <span className="flex flex-col">
            <span className="text-content-primary text-sm font-medium">isDismissable</span>
            <span className="text-content-muted text-xs">Allow closing by clicking backdrop</span>
          </span>
        </Switch>
        <Switch isSelected={isKeyboardDismissDisabled} onChange={setIsKeyboardDismissDisabled}>
          <span className="flex flex-col">
            <span className="text-content-primary text-sm font-medium">
              isKeyboardDismissDisabled
            </span>
            <span className="text-content-muted text-xs">Prevent closing with Escape key</span>
          </span>
        </Switch>
      </div>

      <Button onPress={() => setIsOpen(true)}>
        {isDismissable ? (
          <Unlock aria-hidden="true" className="size-4" />
        ) : (
          <Lock aria-hidden="true" className="size-4" />
        )}
        Open {isDismissable ? 'Dismissable' : 'Locked'} Drawer
      </Button>

      <Drawer
        isDismissable={isDismissable}
        isKeyboardDismissDisabled={isKeyboardDismissDisabled}
        isOpen={isOpen}
        placement="end"
        showCloseButton={isDismissable}
        size="sm"
        variant="floating"
        onOpenChange={setIsOpen}
      >
        <Drawer.Content>
          <Drawer.Header>
            <div>
              <div className="flex items-center gap-2">
                <Drawer.Title>Review Changes</Drawer.Title>
                <Chip color={isDismissable ? 'success' : 'warning'} size="sm" variant="soft">
                  {isDismissable ? 'Dismissable' : 'Locked'}
                </Chip>
              </div>
              <Drawer.Description>
                {isDismissable
                  ? 'Click outside the panel or press Escape to close.'
                  : 'Complete an explicit action below to close this drawer.'}
              </Drawer.Description>
            </div>
          </Drawer.Header>
          <Drawer.Body className="flex flex-col gap-4">
            <Alert
              description={
                isDismissable
                  ? 'Backdrop click dismissal is enabled. Unsaved changes can still be closed accidentally.'
                  : 'Backdrop click is disabled (isDismissable={false}) to protect critical workflows and unsaved edits.'
              }
              icon={<ShieldAlert aria-hidden="true" className="size-4" />}
              status={isDismissable ? 'info' : 'warning'}
              title={isDismissable ? 'Outside click enabled' : 'Protected drawer state'}
              variant="subtle"
            />
            <Text className="text-content-secondary text-sm leading-relaxed" variant="body">
              Escape key dismissal is currently{' '}
              <strong>{isKeyboardDismissDisabled ? 'disabled' : 'enabled'}</strong>.
            </Text>
          </Drawer.Body>
          <Drawer.Footer>
            <Button variant="outline" onPress={() => setIsOpen(false)}>
              Discard
            </Button>
            <Button color="primary" onPress={() => setIsOpen(false)}>
              Save &amp; Close
            </Button>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer>
    </div>
  );
}
