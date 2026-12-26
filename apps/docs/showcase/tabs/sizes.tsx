'use client';

import type { JSX } from 'react';
import type { TabsSize } from '@ideasui/react';

import { Tabs, Text } from '@ideasui/react';

const SIZES: readonly TabsSize[] = ['sm', 'md', 'lg'];

export function Sizes(): JSX.Element {
  return (
    <div className="flex w-full max-w-lg flex-col gap-6">
      {SIZES.map((size) => (
        <div key={size} className="flex flex-col gap-2">
          <Text className="text-content-muted text-xs font-medium tracking-wide uppercase">
            size=&quot;{size}&quot;
          </Text>
          <Tabs defaultSelectedKey="design" size={size}>
            <Tabs.List aria-label={`${size} size tabs`}>
              <Tabs.Tab id="design">Design</Tabs.Tab>
              <Tabs.Tab id="develop">Develop</Tabs.Tab>
              <Tabs.Tab id="deploy">Deploy</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel id="design" />
            <Tabs.Panel id="develop" />
            <Tabs.Panel id="deploy" />
          </Tabs>
        </div>
      ))}
    </div>
  );
}
