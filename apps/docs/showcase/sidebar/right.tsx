'use client';

import type { JSX } from 'react';

import { Sidebar } from '@ideasui/react';
import { Layers, Sliders } from 'lucide-react';

export function Right(): JSX.Element {
  return (
    <div className="border-border-base h-60 w-full overflow-hidden rounded-xl border">
      <Sidebar.Provider className="h-full">
        <Sidebar.Inset>
          <div className="border-border-base flex items-center justify-between border-b px-4 py-2.5">
            <span className="text-content-primary text-sm font-medium">Canvas Editor</span>
            <Sidebar.Trigger aria-label="Toggle inspector" />
          </div>
          <div className="text-content-secondary p-4 text-sm">Right-anchored inspector panel.</div>
        </Sidebar.Inset>
        <Sidebar
          activeKey="props"
          items={[
            { id: 'props', label: 'Properties', icon: <Sliders className="size-4" /> },
            { id: 'layers', label: 'Layers', icon: <Layers className="size-4" /> },
          ]}
          side="right"
        />
      </Sidebar.Provider>
    </div>
  );
}
