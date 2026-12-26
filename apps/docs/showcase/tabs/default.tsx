'use client';

import type { JSX } from 'react';

import { Tabs, TabList, Tab, TabPanel, Text } from '@ideasui/react';

export function Default(): JSX.Element {
  return (
    <div className="w-full max-w-lg">
      <Tabs defaultSelectedKey="overview">
        <TabList aria-label="Project sections">
          <Tab id="overview">Overview</Tab>
          <Tab id="analytics">Analytics</Tab>
          <Tab id="settings">Settings</Tab>
        </TabList>
        <TabPanel id="overview">
          <Text className="text-content-secondary text-sm">
            Track milestones and deployment health.
          </Text>
        </TabPanel>
        <TabPanel id="analytics">
          <Text className="text-content-secondary text-sm">
            Monitor traffic and latency in real time.
          </Text>
        </TabPanel>
        <TabPanel id="settings">
          <Text className="text-content-secondary text-sm">
            Manage variables, webhooks, and access.
          </Text>
        </TabPanel>
      </Tabs>
    </div>
  );
}
