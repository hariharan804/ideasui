'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, Tabs, Text } from '@ideasui/react';

type Key = string | number;

const STEPS: readonly Key[] = ['account', 'team', 'review'];

export function Controlled(): JSX.Element {
  const [selectedKey, setSelectedKey] = useState<Key>('account');
  const currentIndex = STEPS.indexOf(selectedKey);

  return (
    <div className="flex w-full max-w-lg flex-col gap-4">
      <div className="flex items-center justify-between">
        <Text className="text-content-muted text-xs">
          Active tab: <code className="text-content-primary font-mono">{String(selectedKey)}</code>
        </Text>
        <div className="flex gap-2">
          <Button
            isDisabled={currentIndex <= 0}
            size="sm"
            variant="outline"
            onPress={() => setSelectedKey(STEPS[currentIndex - 1] ?? 'account')}
          >
            Back
          </Button>
          <Button
            isDisabled={currentIndex >= STEPS.length - 1}
            size="sm"
            variant="solid"
            onPress={() => setSelectedKey(STEPS[currentIndex + 1] ?? 'review')}
          >
            Next
          </Button>
        </div>
      </div>

      <Tabs
        fullWidth
        selectedKey={selectedKey}
        variant="bordered"
        onSelectionChange={setSelectedKey}
      >
        <Tabs.List aria-label="Onboarding steps">
          <Tabs.Tab id="account">1. Account</Tabs.Tab>
          <Tabs.Tab id="team">2. Team</Tabs.Tab>
          <Tabs.Tab id="review">3. Review</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel id="account">
          <Text className="text-content-secondary text-sm">
            Create your workspace credentials and select a primary region.
          </Text>
        </Tabs.Panel>
        <Tabs.Panel id="team">
          <Text className="text-content-secondary text-sm">
            Invite engineers, designers, and reviewers with role-based permissions.
          </Text>
        </Tabs.Panel>
        <Tabs.Panel id="review">
          <Text className="text-content-secondary text-sm">
            Confirm your setup and launch your new IdeasUI project.
          </Text>
        </Tabs.Panel>
      </Tabs>
    </div>
  );
}
