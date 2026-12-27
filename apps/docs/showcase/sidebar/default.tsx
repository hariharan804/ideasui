'use client';

import type { JSX } from 'react';

import { Sidebar } from '@ideasui/react';
import { Home, Inbox, Settings, Users } from 'lucide-react';

export function Default(): JSX.Element {
  return (
    <div className="border-border-base h-72 w-full overflow-hidden rounded-xl border">
      <Sidebar.Provider className="h-full">
        <Sidebar>
          <Sidebar.Header>
            <img alt="IdeasUI" className="size-6 shrink-0 object-contain" src="/IdeasUI.svg" />
            <span className="text-content-primary truncate text-sm font-semibold group-data-[collapsible=icon]/sidebar:group-data-[state=collapsed]/sidebar:hidden">
              Workspace
            </span>
          </Sidebar.Header>
          <Sidebar.Content>
            <Sidebar.Group>
              <Sidebar.GroupLabel>Overview</Sidebar.GroupLabel>
              <Sidebar.Menu>
                <Sidebar.Item isActive icon={<Home className="size-4" />}>
                  Dashboard
                </Sidebar.Item>
                <Sidebar.Item badge="12" icon={<Inbox className="size-4" />}>
                  Inbox
                </Sidebar.Item>
                <Sidebar.Item icon={<Users className="size-4" />}>Team</Sidebar.Item>
              </Sidebar.Menu>
            </Sidebar.Group>
            <Sidebar.Separator />
            <Sidebar.Group>
              <Sidebar.Menu>
                <Sidebar.Item icon={<Settings className="size-4" />}>Settings</Sidebar.Item>
              </Sidebar.Menu>
            </Sidebar.Group>
          </Sidebar.Content>
          <Sidebar.Footer>
            <span className="text-content-muted truncate text-xs group-data-[collapsible=icon]/sidebar:group-data-[state=collapsed]/sidebar:hidden">
              v1.0.0
            </span>
          </Sidebar.Footer>
        </Sidebar>
        <Sidebar.Inset>
          <div className="border-border-base flex items-center gap-2 border-b px-4 py-2.5">
            <Sidebar.Trigger />
            <span className="text-content-primary text-sm font-medium">Dashboard</span>
          </div>
          <div className="text-content-secondary p-4 text-sm">Main workspace content.</div>
        </Sidebar.Inset>
      </Sidebar.Provider>
    </div>
  );
}
