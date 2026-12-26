'use client';

import type { JSX } from 'react';

import { Activity, CheckCircle2, Terminal } from 'lucide-react';
import { Button, Card, Chip, Tabs, Text } from '@ideasui/react';

export function CardComposition(): JSX.Element {
  return (
    <Card className="w-full max-w-xl" variant="outlined">
      <Card.Header className="flex items-start justify-between gap-4 pb-2">
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-2">
            <Card.Title>Deployment Pipeline</Card.Title>
            <Chip color="success" size="sm" variant="soft">
              Live
            </Chip>
          </div>
          <Card.Description>Last deployed 3 minutes ago from main</Card.Description>
        </div>
        <Button size="sm" variant="outline">
          Redeploy
        </Button>
      </Card.Header>
      <Card.Body className="pt-2">
        <Tabs defaultSelectedKey="status" variant="underline">
          <Tabs.List aria-label="Deployment views">
            <Tabs.Tab id="status" startContent={<CheckCircle2 className="size-4" />}>
              Status
            </Tabs.Tab>
            <Tabs.Tab id="metrics" startContent={<Activity className="size-4" />}>
              Metrics
            </Tabs.Tab>
            <Tabs.Tab
              endContent={
                <Chip color="neutral" size="sm" variant="soft">
                  12
                </Chip>
              }
              id="logs"
              startContent={<Terminal className="size-4" />}
            >
              Logs
            </Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel id="status">
            <div className="grid grid-cols-3 gap-3 pt-1">
              <div className="bg-surface-subtle rounded-lg p-3">
                <Text className="text-content-muted text-xs">Uptime</Text>
                <Text className="text-content-primary text-base font-semibold">99.98%</Text>
              </div>
              <div className="bg-surface-subtle rounded-lg p-3">
                <Text className="text-content-muted text-xs">Latency</Text>
                <Text className="text-content-primary text-base font-semibold">42 ms</Text>
              </div>
              <div className="bg-surface-subtle rounded-lg p-3">
                <Text className="text-content-muted text-xs">Region</Text>
                <Text className="text-content-primary text-base font-semibold">iad1</Text>
              </div>
            </div>
          </Tabs.Panel>
          <Tabs.Panel id="metrics">
            <Text className="text-content-secondary pt-1 text-sm">
              Requests per second peaked at 1,420 RPS with zero 5xx errors in the last 24 hours.
            </Text>
          </Tabs.Panel>
          <Tabs.Panel id="logs">
            <div className="bg-surface-subtle text-content-secondary rounded-lg p-3 font-mono text-xs">
              [12:31:04] Build completed in 8.4s — 0 warnings, 0 errors
            </div>
          </Tabs.Panel>
        </Tabs>
      </Card.Body>
    </Card>
  );
}
