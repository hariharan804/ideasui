'use client';

import type { TabItemConfig } from '@ideasui/react';
import type { JSX } from 'react';

import { Code2, LayoutGrid, Settings } from 'lucide-react';
import { Chip, Tabs, Text } from '@ideasui/react';

const TAB_ITEMS: readonly TabItemConfig[] = [
  {
    id: 'overview',
    label: 'Overview',
    startContent: <LayoutGrid className="size-4" />,
    content: (
      <Text className="text-content-secondary text-sm">
        Pass an items array directly to &lt;Tabs /&gt; to skip repetitive boilerplate.
      </Text>
    ),
  },
  {
    id: 'api',
    label: 'API',
    startContent: <Code2 className="size-4" />,
    endContent: (
      <Chip color="primary" size="sm" variant="soft">
        New
      </Chip>
    ),
    content: (
      <Text className="text-content-secondary text-sm">
        Supports startContent, endContent, and isDisabled per item config.
      </Text>
    ),
  },
  {
    id: 'settings',
    label: 'Settings',
    startContent: <Settings className="size-4" />,
    content: (
      <Text className="text-content-secondary text-sm">
        Full keyboard navigation and ARIA roles work identically to compound usage.
      </Text>
    ),
  },
];

export function Shorthand(): JSX.Element {
  return (
    <div className="w-full max-w-lg">
      <Tabs aria-label="Shorthand tabs example" defaultSelectedKey="overview" items={TAB_ITEMS} />
    </div>
  );
}
