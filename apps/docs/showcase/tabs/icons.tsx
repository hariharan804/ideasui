'use client';

import type { JSX } from 'react';

import { Code2, LayoutGrid, Settings } from 'lucide-react';
import { Chip, Tabs, Text } from '@ideasui/react';

export function Icons(): JSX.Element {
  return (
    <div className="w-full max-w-lg">
      <Tabs defaultSelectedKey="components" variant="underline">
        <Tabs.List aria-label="Workspace navigation">
          <Tabs.Tab
            endContent={
              <Chip color="primary" size="sm" variant="soft">
                12
              </Chip>
            }
            id="components"
            startContent={<LayoutGrid className="size-4" />}
          >
            Components
          </Tabs.Tab>
          <Tabs.Tab
            endContent={
              <Chip color="neutral" size="sm" variant="soft">
                4
              </Chip>
            }
            id="api"
            startContent={<Code2 className="size-4" />}
          >
            API
          </Tabs.Tab>
          <Tabs.Tab id="config" startContent={<Settings className="size-4" />}>
            Config
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel id="components">
          <Text className="text-content-secondary text-sm">
            12 accessible React primitives ready for production with zero axe violations.
          </Text>
        </Tabs.Panel>
        <Tabs.Panel id="api">
          <Text className="text-content-secondary text-sm">
            4 exported sub-components with strict TypeScript generics and full JSDoc.
          </Text>
        </Tabs.Panel>
        <Tabs.Panel id="config">
          <Text className="text-content-secondary text-sm">
            Customize theme tokens, border radius, and motion preferences globally.
          </Text>
        </Tabs.Panel>
      </Tabs>
    </div>
  );
}
