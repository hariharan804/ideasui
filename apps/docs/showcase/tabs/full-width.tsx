'use client';

import type { JSX } from 'react';

import { Tabs, Text } from '@ideasui/react';

export function FullWidth(): JSX.Element {
  return (
    <div className="flex w-full max-w-lg flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Text className="text-content-muted text-xs font-medium tracking-wide uppercase">
          Auto width (default)
        </Text>
        <Tabs defaultSelectedKey="overview">
          <Tabs.List aria-label="Auto width tabs">
            <Tabs.Tab id="overview">Overview</Tabs.Tab>
            <Tabs.Tab id="analytics">Analytics</Tabs.Tab>
            <Tabs.Tab id="settings">Settings</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel id="overview">
            <Text className="text-content-secondary text-sm">
              The tab list hugs its content width automatically using{' '}
              <code className="text-content-primary font-mono">w-fit max-w-full</code>.
            </Text>
          </Tabs.Panel>
          <Tabs.Panel id="analytics">
            <Text className="text-content-secondary text-sm">
              Ideal for inline segmented controls and section switchers.
            </Text>
          </Tabs.Panel>
          <Tabs.Panel id="settings">
            <Text className="text-content-secondary text-sm">
              On narrow viewports, tabs remain horizontally scrollable.
            </Text>
          </Tabs.Panel>
        </Tabs>
      </div>

      <div className="flex flex-col gap-2">
        <Text className="text-content-muted text-xs font-medium tracking-wide uppercase">
          fullWidth
        </Text>
        <Tabs fullWidth defaultSelectedKey="overview">
          <Tabs.List aria-label="Full width tabs">
            <Tabs.Tab id="overview">Overview</Tabs.Tab>
            <Tabs.Tab id="analytics">Analytics</Tabs.Tab>
            <Tabs.Tab id="settings">Settings</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel id="overview">
            <Text className="text-content-secondary text-sm">
              Tabs expand equally across the full container width.
            </Text>
          </Tabs.Panel>
          <Tabs.Panel id="analytics">
            <Text className="text-content-secondary text-sm">
              Great for mobile-first views, drawers, and compact cards.
            </Text>
          </Tabs.Panel>
          <Tabs.Panel id="settings">
            <Text className="text-content-secondary text-sm">
              Each trigger receives <code className="text-content-primary font-mono">flex-1</code>.
            </Text>
          </Tabs.Panel>
        </Tabs>
      </div>
    </div>
  );
}
