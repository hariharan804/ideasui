'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Sidebar, Switch } from '@ideasui/react';
import { Home, Inbox, Settings } from 'lucide-react';

export function Controlled(): JSX.Element {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex w-full flex-col gap-3">
      <Switch isSelected={isCollapsed} onChange={setIsCollapsed}>
        Collapsed (or press Ctrl/Cmd + B)
      </Switch>
      <div className="border-border-base h-60 overflow-hidden rounded-xl border">
        <Sidebar.Provider
          className="h-full"
          isCollapsed={isCollapsed}
          onCollapsedChange={setIsCollapsed}
        >
          <Sidebar
            activeKey="home"
            items={[
              { id: 'home', label: 'Home', icon: <Home className="size-4" /> },
              { id: 'inbox', label: 'Inbox', icon: <Inbox className="size-4" /> },
              { id: 'settings', label: 'Settings', icon: <Settings className="size-4" /> },
            ]}
          />
          <Sidebar.Inset className="p-4">
            <div className="text-content-secondary text-sm">
              State:{' '}
              <strong className="text-content-primary">
                {isCollapsed ? 'collapsed' : 'expanded'}
              </strong>
            </div>
          </Sidebar.Inset>
        </Sidebar.Provider>
      </div>
    </div>
  );
}
