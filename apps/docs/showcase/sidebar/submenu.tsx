'use client';

import type { JSX } from 'react';

import { Sidebar } from '@ideasui/react';
import { Home, Shield, Users } from 'lucide-react';

export function Submenu(): JSX.Element {
  return (
    <div className="border-border-base h-64 w-full overflow-hidden rounded-xl border">
      <Sidebar.Provider className="h-full">
        <Sidebar>
          <Sidebar.Content>
            <Sidebar.Menu>
              <Sidebar.Item isActive icon={<Home className="size-4" />}>
                Home
              </Sidebar.Item>
              <Sidebar.Submenu defaultOpen icon={<Users className="size-4" />} label="Organization">
                <Sidebar.Item>Members</Sidebar.Item>
                <Sidebar.Item>Invitations</Sidebar.Item>
                <Sidebar.Item>Roles</Sidebar.Item>
              </Sidebar.Submenu>
              <Sidebar.Submenu icon={<Shield className="size-4" />} label="Security">
                <Sidebar.Item>Audit Logs</Sidebar.Item>
                <Sidebar.Item>API Keys</Sidebar.Item>
              </Sidebar.Submenu>
            </Sidebar.Menu>
          </Sidebar.Content>
        </Sidebar>
        <Sidebar.Inset>
          <div className="border-border-base flex items-center gap-2 border-b px-4 py-2.5">
            <Sidebar.Trigger />
            <span className="text-content-primary text-sm font-medium">Nested Submenus</span>
          </div>
        </Sidebar.Inset>
      </Sidebar.Provider>
    </div>
  );
}
