'use client';

import type { JSX } from 'react';

import { CreditCard, Mail, Shield } from 'lucide-react';
import { Accordion, Button, Chip, Switch, Text } from '@ideasui/react';

export function RichContent(): JSX.Element {
  return (
    <div className="w-full max-w-lg">
      <Accordion defaultExpandedKeys={['security']} selectionMode="multiple" variant="shadow">
        <Accordion.Item id="security">
          <Accordion.Trigger startContent={<Shield className="text-primary size-4" />}>
            <span className="flex items-center gap-2">
              Security &amp; 2FA
              <Chip color="success" size="sm" variant="soft">
                Recommended
              </Chip>
            </span>
          </Accordion.Trigger>
          <Accordion.Content className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col">
                <Text className="text-content-primary text-sm font-medium">
                  Two-factor authentication
                </Text>
                <Text className="text-content-muted text-xs">
                  Require a passkey or authenticator code on sign-in.
                </Text>
              </div>
              <Switch defaultSelected size="sm" />
            </div>
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col">
                <Text className="text-content-primary text-sm font-medium">New device alerts</Text>
                <Text className="text-content-muted text-xs">
                  Notify immediately when a new browser signs in.
                </Text>
              </div>
              <Switch defaultSelected size="sm" />
            </div>
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item id="notifications">
          <Accordion.Trigger startContent={<Mail className="text-content-secondary size-4" />}>
            Email Notifications
          </Accordion.Trigger>
          <Accordion.Content className="flex flex-col gap-3">
            <Text className="text-content-secondary text-sm">
              Choose which workspace updates and weekly summaries are sent to your inbox.
            </Text>
            <div>
              <Button size="sm" variant="outline">
                Manage subscriptions
              </Button>
            </div>
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item id="billing">
          <Accordion.Trigger
            startContent={<CreditCard className="text-content-secondary size-4" />}
          >
            Billing &amp; Plan
          </Accordion.Trigger>
          <Accordion.Content className="flex items-center justify-between gap-4">
            <div>
              <Text className="text-content-primary text-sm font-medium">Pro Workspace</Text>
              <Text className="text-content-muted text-xs">Renews Jan 15, 2027</Text>
            </div>
            <Button size="sm" variant="solid">
              Manage plan
            </Button>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
  );
}
