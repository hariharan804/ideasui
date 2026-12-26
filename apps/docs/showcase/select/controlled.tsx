'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, Select, Text } from '@ideasui/react';

const PLANS = [
  { id: 'free', label: 'Free' },
  { id: 'pro', label: 'Pro' },
  { id: 'enterprise', label: 'Enterprise' },
];

export function Controlled(): JSX.Element {
  const [plan, setPlan] = useState<string | number | null>('pro');
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <Text className="text-content-muted text-xs">
          Plan: <code className="text-content-primary font-mono">{String(plan)}</code>
        </Text>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onPress={() => setIsOpen((v) => !v)}>
            {isOpen ? 'Close' : 'Open'}
          </Button>
          <Button size="sm" variant="ghost" onPress={() => setPlan('free')}>
            Reset
          </Button>
        </div>
      </div>

      <Select
        isOpen={isOpen}
        items={PLANS}
        label="Subscription Plan"
        selectedKey={plan}
        onOpenChange={setIsOpen}
        onSelectionChange={setPlan}
      />
    </div>
  );
}
