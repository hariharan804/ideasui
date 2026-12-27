'use client';

import type { JSX } from 'react';

import { Select, Text } from '@ideasui/react';

const OPTIONS = [
  { id: 'bottom', label: 'Opens below (default)' },
  { id: 'top', label: 'Opens above when near bottom' },
  { id: 'flip', label: 'Collision-aware auto-flip' },
];

export function Placement(): JSX.Element {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Select
        shouldFlip
        defaultSelectedKey="flip"
        description="Automatically flips from bottom to top when bottom viewport space is unavailable."
        items={OPTIONS}
        label="Auto-flip placement"
        placement="bottom start"
      />
      <Select
        shouldFlip
        defaultSelectedKey="top"
        items={OPTIONS}
        label="Preferred top placement"
        placement="top start"
      />
      <Text className="text-content-muted text-xs">
        Powered by shared <code className="text-content-primary font-mono">@ideasui/overlay</code>{' '}
        <code className="text-content-primary font-mono">OverlayPositioner</code>.
      </Text>
    </div>
  );
}
