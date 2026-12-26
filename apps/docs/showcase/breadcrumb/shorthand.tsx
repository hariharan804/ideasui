'use client';

import type { BreadcrumbItemConfig } from '@ideasui/react';
import type { JSX } from 'react';

import { ChevronRight, Home } from 'lucide-react';
import { Breadcrumb } from '@ideasui/react';

const ITEMS: readonly BreadcrumbItemConfig[] = [
  { label: 'Home', href: '#home', startContent: <Home className="size-3.5" /> },
  { label: 'Components', href: '#components' },
  { label: 'Navigation', href: '#navigation' },
  { label: 'Breadcrumb', isCurrent: true },
];

export function Shorthand(): JSX.Element {
  return (
    <Breadcrumb
      items={ITEMS}
      separator={<ChevronRight className="size-3.5" />}
      variant="bordered"
    />
  );
}
