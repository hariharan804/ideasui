'use client';

import type { JSX, Key } from 'react';

import { useState } from 'react';
import { Sidebar } from '@ideasui/react';
import { BarChart3, Home, Inbox, Settings } from 'lucide-react';

const ITEMS = [
  { id: 'home', label: 'Home', icon: <Home className="size-4" /> },
  { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="size-4" /> },
  { id: 'inbox', label: 'Inbox', icon: <Inbox className="size-4" />, badge: '4' },
  { id: 'settings', label: 'Settings', icon: <Settings className="size-4" /> },
];

export function Shorthand(): JSX.Element {
  const [activeKey, setActiveKey] = useState<Key>('home');

  return (
    <div className="border-border-base h-72 w-full overflow-hidden rounded-xl border">
      <Sidebar.Provider className="h-full">
        <Sidebar
          activeKey={activeKey}
          footer={
            <span className="text-content-muted truncate text-xs group-data-[collapsible=icon]/sidebar:group-data-[state=collapsed]/sidebar:hidden">
              Free Plan
            </span>
          }
          header={
            <>
              <img alt="IdeasUI" className="size-6 shrink-0 object-contain" src="/IdeasUI.svg" />
              <span className="text-content-primary truncate text-sm font-semibold group-data-[collapsible=icon]/sidebar:group-data-[state=collapsed]/sidebar:hidden">
                IdeasUI
              </span>
            </>
          }
          items={ITEMS}
          onNavigate={setActiveKey}
        />
        <Sidebar.Inset>
          <div className="border-border-base flex items-center gap-2 border-b px-4 py-2.5">
            <Sidebar.Trigger />
            <span className="text-content-primary text-sm font-medium capitalize">
              {String(activeKey)}
            </span>
          </div>
          <div className="text-content-secondary p-4 text-sm">
            Active route: <strong className="text-content-primary">{String(activeKey)}</strong>
          </div>
        </Sidebar.Inset>
      </Sidebar.Provider>
    </div>
  );
}
