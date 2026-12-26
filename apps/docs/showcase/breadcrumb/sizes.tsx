'use client';

import type { BreadcrumbSize } from '@ideasui/react';
import type { JSX } from 'react';

import { Breadcrumb, Text } from '@ideasui/react';

const SIZES: readonly BreadcrumbSize[] = ['sm', 'md', 'lg'];

export function Sizes(): JSX.Element {
  return (
    <div className="flex flex-col gap-4">
      {SIZES.map((size) => (
        <div key={size} className="flex flex-col gap-1.5">
          <Text className="text-content-muted text-xs font-medium tracking-wide uppercase">
            size=&quot;{size}&quot;
          </Text>
          <Breadcrumb size={size} variant="solid">
            <Breadcrumb.Item href="#home">Home</Breadcrumb.Item>
            <Breadcrumb.Item href="#components">Components</Breadcrumb.Item>
            <Breadcrumb.Item isCurrent>Breadcrumb</Breadcrumb.Item>
          </Breadcrumb>
        </div>
      ))}
    </div>
  );
}
