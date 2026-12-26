'use client';

import type { JSX } from 'react';

import { Tabs, Text } from '@ideasui/react';

interface DynamicTabItem {
  readonly id: string;
  readonly label: string;
  readonly description: string;
}

const ITEMS: readonly DynamicTabItem[] = [
  {
    id: 'photos',
    label: 'Photos',
    description: 'Browse uploaded images, aspect ratio presets, and CDN optimization stats.',
  },
  {
    id: 'music',
    label: 'Music',
    description: 'Manage audio tracks, lossless transcodes, and playlist collections.',
  },
  {
    id: 'videos',
    label: 'Videos',
    description: 'Inspect adaptive streaming bitrates, captions, and thumbnail sprites.',
  },
];

export function Dynamic(): JSX.Element {
  return (
    <div className="w-full max-w-lg">
      <Tabs defaultSelectedKey="photos">
        <Tabs.List aria-label="Media library" items={ITEMS}>
          {(item) => <Tabs.Tab id={item.id}>{item.label}</Tabs.Tab>}
        </Tabs.List>
        {ITEMS.map((item) => (
          <Tabs.Panel key={item.id} id={item.id}>
            <Text className="text-content-secondary text-sm">{item.description}</Text>
          </Tabs.Panel>
        ))}
      </Tabs>
    </div>
  );
}
