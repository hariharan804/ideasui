'use client';

import type { JSX } from 'react';

import { Button, DropdownMenu } from '@ideasui/react';
import { CreditCard, LogOut, Settings, User } from 'lucide-react';

export function Sections(): JSX.Element {
  return (
    <DropdownMenu>
      <DropdownMenu.Trigger>
        <Button variant="outline">Account</Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content aria-label="Account navigation">
        <DropdownMenu.Section>
          <DropdownMenu.Label>My Account</DropdownMenu.Label>
          <DropdownMenu.Item id="profile" startContent={<User className="size-4" />}>
            Profile
          </DropdownMenu.Item>
          <DropdownMenu.Item id="billing" startContent={<CreditCard className="size-4" />}>
            Billing
          </DropdownMenu.Item>
          <DropdownMenu.Item id="settings" startContent={<Settings className="size-4" />}>
            Settings
          </DropdownMenu.Item>
        </DropdownMenu.Section>
        <DropdownMenu.Separator />
        <DropdownMenu.Item color="danger" id="logout" startContent={<LogOut className="size-4" />}>
          Log out
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}
