'use client';

import type { JSX } from 'react';

import { Sidebar } from '@ideasui/react';
import { FileText, Home, Settings } from 'lucide-react';

export function Offcanvas(): JSX.Element {
  return (
    <div className="border-border-base h-64 w-full overflow-hidden rounded-xl border">
      <Sidebar.Provider className="h-full">
        <Sidebar
          activeKey="home"
          collapsible="offcanvas"
          items={[
            { id: 'home', label: 'Home', icon: <Home className="size-4" /> },
            { id: 'docs', label: 'Documents', icon: <FileText className="size-4" /> },
            { id: 'settings', label: 'Settings', icon: <Settings className="size-4" /> },
          ]}
        />
        <Sidebar.Inset>
          <div className="border-border-base flex items-center gap-2 border-b px-4 py-2.5">
            <Sidebar.Trigger />
            <span className="text-content-primary text-sm font-medium">Offcanvas Mode</span>
          </div>
          <div className="text-content-secondary p-4 text-sm">
            Collapses completely off-screen for distraction-free reading.
          </div>
        </Sidebar.Inset>
      </Sidebar.Provider>
    </div>
  );
}
