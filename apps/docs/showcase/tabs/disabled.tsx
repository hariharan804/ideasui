'use client';

import type { JSX } from 'react';

import { Tabs, Text } from '@ideasui/react';

export function Disabled(): JSX.Element {
  return (
    <div className="w-full max-w-lg">
      <Tabs defaultSelectedKey="general" disabledKeys={['enterprise']}>
        <Tabs.List aria-label="Plan tiers">
          <Tabs.Tab id="general">General</Tabs.Tab>
          <Tabs.Tab id="pro">Pro</Tabs.Tab>
          <Tabs.Tab id="enterprise">Enterprise</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel id="general">
          <Text className="text-content-secondary text-sm">
            Core features included for individual developers and open-source projects.
          </Text>
        </Tabs.Panel>
        <Tabs.Panel id="pro">
          <Text className="text-content-secondary text-sm">
            Priority builds, team seats, and advanced analytics for growing teams.
          </Text>
        </Tabs.Panel>
        <Tabs.Panel id="enterprise">
          <Text className="text-content-secondary text-sm">
            Contact sales to unlock SSO, audit logs, and dedicated support SLAs.
          </Text>
        </Tabs.Panel>
      </Tabs>
    </div>
  );
}
