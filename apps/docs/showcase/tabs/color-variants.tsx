'use client';

import type { JSX } from 'react';
import type { TabsColor } from '@ideasui/react';

import { Tabs, Text } from '@ideasui/react';

const COLORS: readonly TabsColor[] = ['primary', 'neutral', 'success', 'warning', 'danger'];

export function ColorVariants(): JSX.Element {
  return (
    <div className="grid w-full max-w-2xl gap-6 md:grid-cols-2">
      <div className="flex flex-col gap-3">
        <Text className="text-content-muted text-xs font-medium tracking-wide uppercase">
          Bordered
        </Text>
        {COLORS.map((color) => (
          <Tabs key={color} color={color} defaultSelectedKey="a" size="sm" variant="bordered">
            <Tabs.List aria-label={`Bordered ${color} tabs`}>
              <Tabs.Tab className="capitalize" id="a">
                {color}
              </Tabs.Tab>
              <Tabs.Tab id="b">Details</Tabs.Tab>
              <Tabs.Tab id="c">Logs</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel id="a" />
            <Tabs.Panel id="b" />
            <Tabs.Panel id="c" />
          </Tabs>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        <Text className="text-content-muted text-xs font-medium tracking-wide uppercase">
          Light
        </Text>
        {COLORS.map((color) => (
          <Tabs key={color} color={color} defaultSelectedKey="a" size="sm" variant="light">
            <Tabs.List aria-label={`Light ${color} tabs`}>
              <Tabs.Tab className="capitalize" id="a">
                {color}
              </Tabs.Tab>
              <Tabs.Tab id="b">Details</Tabs.Tab>
              <Tabs.Tab id="c">Logs</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel id="a" />
            <Tabs.Panel id="b" />
            <Tabs.Panel id="c" />
          </Tabs>
        ))}
      </div>
    </div>
  );
}
