'use client';

import type { JSX } from 'react';

import { Sidebar } from '@ideasui/react';
import { Folder, Home, Settings, Users } from 'lucide-react';

export function CollapsibleIcon(): JSX.Element {
  return (
    <div className="border-border-base h-64 w-full overflow-hidden rounded-xl border">
      <Sidebar.Provider defaultCollapsed className="h-full">
        <Sidebar
          activeKey="home"
          collapsible="icon"
          items={[
            { id: 'home', label: 'Home', icon: <Home className="size-4" /> },
            { id: 'projects', label: 'Projects', icon: <Folder className="size-4" /> },
            { id: 'team', label: 'Team', icon: <Users className="size-4" /> },
            { id: 'settings', label: 'Settings', icon: <Settings className="size-4" /> },
          ]}
        />
        <Sidebar.Inset>
          <div className="border-border-base flex items-center gap-2 border-b px-4 py-2.5">
            <Sidebar.Trigger />
            <span className="text-content-primary text-sm font-medium">Icon Rail Mode</span>
          </div>
          <div className="text-content-secondary p-4 text-sm">
            Click the toggle button or drag-click the sidebar edge rail to expand.
          </div>
        </Sidebar.Inset>
      </Sidebar.Provider>
    </div>
  );
}
