'use client';

import type { JSX } from 'react';

import { Breadcrumb, Text } from '@ideasui/react';

export function Disabled(): JSX.Element {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <Text className="text-content-muted text-xs font-medium tracking-wide uppercase">
          Single disabled item
        </Text>
        <Breadcrumb>
          <Breadcrumb.Item href="#home">Home</Breadcrumb.Item>
          <Breadcrumb.Item isDisabled href="#archive">
            Archive
          </Breadcrumb.Item>
          <Breadcrumb.Item isCurrent>2026 Report</Breadcrumb.Item>
        </Breadcrumb>
      </div>

      <div className="flex flex-col gap-1.5">
        <Text className="text-content-muted text-xs font-medium tracking-wide uppercase">
          Entire breadcrumb disabled
        </Text>
        <Breadcrumb isDisabled variant="solid">
          <Breadcrumb.Item href="#home">Home</Breadcrumb.Item>
          <Breadcrumb.Item href="#docs">Docs</Breadcrumb.Item>
          <Breadcrumb.Item isCurrent>Breadcrumb</Breadcrumb.Item>
        </Breadcrumb>
      </div>
    </div>
  );
}
