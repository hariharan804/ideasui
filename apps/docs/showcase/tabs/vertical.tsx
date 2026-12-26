'use client';

import type { JSX } from 'react';

import { Bell, CreditCard, Shield, User } from 'lucide-react';
import { Card, Tabs, Text } from '@ideasui/react';

export function Vertical(): JSX.Element {
  return (
    <Card className="w-full max-w-xl" variant="outlined">
      <Card.Body className="p-4">
        <Tabs defaultSelectedKey="profile" orientation="vertical" variant="light">
          <Tabs.List aria-label="Account settings">
            <Tabs.Tab id="profile" startContent={<User className="size-4" />}>
              Profile
            </Tabs.Tab>
            <Tabs.Tab id="security" startContent={<Shield className="size-4" />}>
              Security
            </Tabs.Tab>
            <Tabs.Tab id="billing" startContent={<CreditCard className="size-4" />}>
              Billing
            </Tabs.Tab>
            <Tabs.Tab id="notifications" startContent={<Bell className="size-4" />}>
              Notifications
            </Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel id="profile">
            <div className="flex flex-col gap-1">
              <Text className="text-content-primary font-semibold">Profile details</Text>
              <Text className="text-content-secondary text-sm">
                Update your display name, avatar, and public biography visible to collaborators.
              </Text>
            </div>
          </Tabs.Panel>
          <Tabs.Panel id="security">
            <div className="flex flex-col gap-1">
              <Text className="text-content-primary font-semibold">Security &amp; 2FA</Text>
              <Text className="text-content-secondary text-sm">
                Manage passkeys, active sessions, and two-factor authentication methods.
              </Text>
            </div>
          </Tabs.Panel>
          <Tabs.Panel id="billing">
            <div className="flex flex-col gap-1">
              <Text className="text-content-primary font-semibold">Billing &amp; invoices</Text>
              <Text className="text-content-secondary text-sm">
                Review your current plan, payment methods, and downloadable tax receipts.
              </Text>
            </div>
          </Tabs.Panel>
          <Tabs.Panel id="notifications">
            <div className="flex flex-col gap-1">
              <Text className="text-content-primary font-semibold">Notification preferences</Text>
              <Text className="text-content-secondary text-sm">
                Choose which product alerts and digest emails are sent to your inbox.
              </Text>
            </div>
          </Tabs.Panel>
        </Tabs>
      </Card.Body>
    </Card>
  );
}
