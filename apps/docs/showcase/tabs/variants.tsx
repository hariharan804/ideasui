'use client';

import type { JSX } from 'react';
import type { TabsVariant } from '@ideasui/react';

import { Tabs, Text } from '@ideasui/react';

const VARIANTS: readonly TabsVariant[] = ['solid', 'underline', 'bordered', 'light'];

export function Variants(): JSX.Element {
  return (
    <div className="flex w-full max-w-lg flex-col gap-6">
      {VARIANTS.map((variant) => (
        <div key={variant} className="flex flex-col gap-2">
          <Text className="text-content-muted text-xs font-medium tracking-wide uppercase">
            {variant}
          </Text>
          <Tabs defaultSelectedKey="photos" variant={variant}>
            <Tabs.List aria-label={`${variant} tabs example`}>
              <Tabs.Tab id="photos">Photos</Tabs.Tab>
              <Tabs.Tab id="music">Music</Tabs.Tab>
              <Tabs.Tab id="videos">Videos</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel id="photos">
              <Text className="text-content-secondary text-sm">
                Showing the <strong className="text-content-primary">{variant}</strong> variant
                active tab indicator.
              </Text>
            </Tabs.Panel>
            <Tabs.Panel id="music">
              <Text className="text-content-secondary text-sm">
                Curated playlists and lossless audio libraries.
              </Text>
            </Tabs.Panel>
            <Tabs.Panel id="videos">
              <Text className="text-content-secondary text-sm">
                Recorded sessions, product demos, and clips.
              </Text>
            </Tabs.Panel>
          </Tabs>
        </div>
      ))}
    </div>
  );
}
