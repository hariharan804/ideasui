'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Select, Text } from '@ideasui/react';

const USERS = [
  { userId: 'u_1', fullName: 'Ada Lovelace', role: 'Principal Engineer' },
  { userId: 'u_2', fullName: 'Grace Hopper', role: 'System Architect' },
  { userId: 'u_3', fullName: 'Margaret Hamilton', role: 'Flight Lead' },
];

export function Scopes(): JSX.Element {
  const [selectedId, setSelectedId] = useState<string | number | null>('u_1');

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Select
        items={USERS}
        label="Assignee"
        labelScope={(user) => `${user.fullName} — ${user.role}`}
        selectedKey={selectedId}
        valueScope="userId"
        onSelectionChange={setSelectedId}
      />
      <Text className="text-content-muted text-xs">
        Selected ID: <code className="text-content-primary font-mono">{String(selectedId)}</code>
      </Text>
    </div>
  );
}
