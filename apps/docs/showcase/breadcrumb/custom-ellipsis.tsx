'use client';

import type { JSX } from 'react';

import { MoreHorizontal } from 'lucide-react';
import { Breadcrumb, Text } from '@ideasui/react';

export function CustomEllipsis(): JSX.Element {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <Text className="text-content-muted text-xs font-medium tracking-wide uppercase">
          Auto-collapsed (2 before, 1 after)
        </Text>
        <Breadcrumb itemsAfterCollapse={1} itemsBeforeCollapse={2} maxItems={4} variant="bordered">
          <Breadcrumb.Item href="#home">Home</Breadcrumb.Item>
          <Breadcrumb.Item href="#workspace">Workspace</Breadcrumb.Item>
          <Breadcrumb.Item href="#projects">Projects</Breadcrumb.Item>
          <Breadcrumb.Item href="#design">Design System</Breadcrumb.Item>
          <Breadcrumb.Item isCurrent>Tokens</Breadcrumb.Item>
        </Breadcrumb>
      </div>

      <div className="flex flex-col gap-1.5">
        <Text className="text-content-muted text-xs font-medium tracking-wide uppercase">
          Explicit Breadcrumb.Ellipsis
        </Text>
        <Breadcrumb>
          <Breadcrumb.Item href="#home">Home</Breadcrumb.Item>
          <Breadcrumb.Ellipsis aria-label="3 hidden parent folders">
            <MoreHorizontal className="size-4" />
          </Breadcrumb.Ellipsis>
          <Breadcrumb.Item href="#components">Components</Breadcrumb.Item>
          <Breadcrumb.Item isCurrent>Breadcrumb</Breadcrumb.Item>
        </Breadcrumb>
      </div>
    </div>
  );
}
