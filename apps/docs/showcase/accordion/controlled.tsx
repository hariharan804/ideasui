'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Accordion, Button } from '@ideasui/react';

type Key = string | number;
const ALL_KEYS: readonly Key[] = ['a', 'b', 'c'];

export function Controlled(): JSX.Element {
  const [expandedKeys, setExpandedKeys] = useState<Set<Key>>(new Set(['a']));

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline" onPress={() => setExpandedKeys(new Set(ALL_KEYS))}>
          Expand all
        </Button>
        <Button size="sm" variant="outline" onPress={() => setExpandedKeys(new Set())}>
          Collapse all
        </Button>
      </div>

      <Accordion
        expandedKeys={expandedKeys}
        selectionMode="multiple"
        variant="bordered"
        onExpandedChange={setExpandedKeys}
      >
        <Accordion.Item id="a">
          <Accordion.Trigger>Account</Accordion.Trigger>
          <Accordion.Content>Update email and workspace preferences.</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item id="b">
          <Accordion.Trigger>Billing</Accordion.Trigger>
          <Accordion.Content>View invoices and manage your subscription.</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item id="c">
          <Accordion.Trigger>Integrations</Accordion.Trigger>
          <Accordion.Content>Connect GitHub, Slack, and webhooks.</Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
  );
}
