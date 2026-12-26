'use client';

import type { JSX } from 'react';

import { Bell, Plus, Shield, User } from 'lucide-react';
import { Accordion } from '@ideasui/react';

export function Icons(): JSX.Element {
  return (
    <div className="w-full max-w-lg">
      <Accordion
        classNames={{ indicator: 'group-data-[expanded]/item:rotate-45' }}
        variant="bordered"
      >
        <Accordion.Item id="profile">
          <Accordion.Trigger
            indicator={<Plus className="size-4" />}
            startContent={<User className="size-4" />}
          >
            Profile
          </Accordion.Trigger>
          <Accordion.Content>Manage your display name and avatar.</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item id="security">
          <Accordion.Trigger
            indicator={<Plus className="size-4" />}
            startContent={<Shield className="size-4" />}
          >
            Security
          </Accordion.Trigger>
          <Accordion.Content>Configure passkeys and two-factor auth.</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item id="notifications">
          <Accordion.Trigger
            indicator={<Plus className="size-4" />}
            startContent={<Bell className="size-4" />}
          >
            Notifications
          </Accordion.Trigger>
          <Accordion.Content>Choose email and push alert preferences.</Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
  );
}
