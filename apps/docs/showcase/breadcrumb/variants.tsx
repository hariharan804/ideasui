'use client';

import type { BreadcrumbVariant } from '@ideasui/react';
import type { JSX } from 'react';

import { Breadcrumb, Text } from '@ideasui/react';

const VARIANTS: readonly BreadcrumbVariant[] = ['default', 'solid', 'bordered'];

export function Variants(): JSX.Element {
  return (
    <div className="flex flex-col gap-4">
      {VARIANTS.map((variant) => (
        <div key={variant} className="flex flex-col gap-1.5">
          <Text className="text-content-muted text-xs font-medium tracking-wide uppercase">
            {variant}
          </Text>
          <Breadcrumb variant={variant}>
            <Breadcrumb.Item href="#home">Home</Breadcrumb.Item>
            <Breadcrumb.Item href="#docs">Docs</Breadcrumb.Item>
            <Breadcrumb.Item isCurrent>Breadcrumb</Breadcrumb.Item>
          </Breadcrumb>
        </div>
      ))}
    </div>
  );
}
