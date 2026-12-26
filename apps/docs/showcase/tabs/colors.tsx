'use client';

import type { JSX } from 'react';
import type { TabsColor } from '@ideasui/react';

import { Tabs, Text } from '@ideasui/react';

const COLORS: readonly TabsColor[] = ['primary', 'neutral', 'success', 'warning', 'danger'];

export function Colors(): JSX.Element {
  return (
    <div className="flex w-full max-w-lg flex-col gap-5">
      {COLORS.map((color) => (
        <div key={color} className="flex flex-col gap-1.5">
          <Text className="text-content-muted text-xs font-medium capitalize">{color}</Text>
          <Tabs color={color} defaultSelectedKey="first" variant="underline">
            <Tabs.List aria-label={`${color} color tabs`}>
              <Tabs.Tab id="first">Overview</Tabs.Tab>
              <Tabs.Tab id="second">Activity</Tabs.Tab>
              <Tabs.Tab id="third">Reports</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel id="first" />
            <Tabs.Panel id="second" />
            <Tabs.Panel id="third" />
          </Tabs>
        </div>
      ))}
    </div>
  );
}
