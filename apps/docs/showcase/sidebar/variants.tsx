'use client';

import type { JSX } from 'react';

import { Sidebar } from '@ideasui/react';
import { Home, Inbox, Settings } from 'lucide-react';

export function Variants(): JSX.Element {
  return (
    <div className="flex w-full flex-col gap-4">
      {(['sidebar', 'floating', 'inset'] as const).map((variant) => (
        <div
          key={variant}
          className="border-border-base bg-surface-subtle h-48 overflow-hidden rounded-xl border"
        >
          <Sidebar.Provider className="h-full">
            <Sidebar
              activeKey="home"
              items={[
                { id: 'home', label: 'Home', icon: <Home className="size-4" /> },
                { id: 'inbox', label: 'Inbox', icon: <Inbox className="size-4" /> },
                { id: 'settings', label: 'Settings', icon: <Settings className="size-4" /> },
              ]}
              variant={variant}
            />
            <Sidebar.Inset className="p-4">
              <div className="flex items-center gap-2">
                <Sidebar.Trigger />
                <span className="text-content-primary text-sm font-medium">
                  variant=&quot;{variant}&quot;
                </span>
              </div>
            </Sidebar.Inset>
          </Sidebar.Provider>
        </div>
      ))}
    </div>
  );
}
