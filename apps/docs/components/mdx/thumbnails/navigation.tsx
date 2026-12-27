'use client';

import type { ReactNode } from 'react';

import { Accordion, Breadcrumb, Tabs } from '@ideasui/react';

export const navigationThumbnails: Readonly<Record<string, () => ReactNode>> = {
  tabs: () => (
    <Tabs className="w-full max-w-[196px]" defaultSelectedKey="a" size="sm" variant="solid">
      <Tabs.List aria-label="Tabs preview">
        <Tabs.Tab id="a">Overview</Tabs.Tab>
        <Tabs.Tab id="b">Settings</Tabs.Tab>
      </Tabs.List>
    </Tabs>
  ),
  breadcrumb: () => (
    <Breadcrumb size="sm" variant="bordered">
      <Breadcrumb.Item>Home</Breadcrumb.Item>
      <Breadcrumb.Item>Docs</Breadcrumb.Item>
      <Breadcrumb.Item isCurrent>UI</Breadcrumb.Item>
    </Breadcrumb>
  ),
  accordion: () => (
    <Accordion
      className="w-full max-w-[196px]"
      defaultExpandedKeys={['1']}
      size="sm"
      variant="bordered"
    >
      <Accordion.Item id="1">
        <Accordion.Trigger className="px-3 py-2 text-xs">Overview</Accordion.Trigger>
        <Accordion.Content className="px-3 pb-2 text-[11px]">
          Accessible disclosure.
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item id="2">
        <Accordion.Trigger className="px-3 py-2 text-xs">Tokens</Accordion.Trigger>
        <Accordion.Content className="px-3 pb-2 text-[11px]">OKLCH colors.</Accordion.Content>
      </Accordion.Item>
    </Accordion>
  ),
  pagination: () => (
    <div className="flex items-center justify-center gap-1.5">
      <span className="bg-surface-muted/70 text-content-muted inline-flex size-6 items-center justify-center rounded-md text-[11px]">
        ‹
      </span>
      <span className="bg-surface-muted/70 text-content-primary inline-flex size-6 items-center justify-center rounded-md text-[11px] font-medium">
        1
      </span>
      <span className="bg-primary text-on-primary inline-flex size-6 items-center justify-center rounded-md text-[11px] font-semibold">
        2
      </span>
      <span className="bg-surface-muted/70 text-content-primary inline-flex size-6 items-center justify-center rounded-md text-[11px] font-medium">
        3
      </span>
      <span className="bg-surface-muted/70 text-content-muted inline-flex size-6 items-center justify-center rounded-md text-[11px]">
        ›
      </span>
    </div>
  ),
  stepper: () => (
    <div className="flex w-full max-w-[180px] items-center gap-1.5">
      <span className="bg-primary text-on-primary inline-flex size-6 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold">
        ✓
      </span>
      <span className="bg-primary h-0.5 flex-1 rounded-full" />
      <span className="bg-primary text-on-primary inline-flex size-6 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold">
        2
      </span>
      <span className="bg-border-base h-0.5 flex-1 rounded-full" />
      <span className="border-border-base bg-surface text-content-muted inline-flex size-6 shrink-0 items-center justify-center rounded-full border text-[10px] font-semibold">
        3
      </span>
    </div>
  ),
  sidebar: () => (
    <div className="border-border-base bg-surface flex h-20 w-full max-w-[180px] overflow-hidden rounded-lg border shadow-xs">
      <div className="border-border-base bg-surface-subtle flex w-14 flex-col gap-1.5 border-r p-2">
        <div className="bg-primary-subtle h-2.5 w-full rounded" />
        <div className="bg-surface-muted h-2 w-4/5 rounded" />
        <div className="bg-surface-muted h-2 w-full rounded" />
        <div className="bg-surface-muted mt-auto h-2 w-3/4 rounded" />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-2">
        <div className="bg-surface-muted h-2.5 w-2/3 rounded" />
        <div className="bg-surface-muted/60 h-2 w-full rounded" />
        <div className="bg-surface-muted/60 h-2 w-4/5 rounded" />
      </div>
    </div>
  ),
};
