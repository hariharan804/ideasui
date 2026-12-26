'use client';

import type { JSX } from 'react';

import { ChevronRight } from 'lucide-react';
import { Breadcrumb } from '@ideasui/react';

export function EndContent(): JSX.Element {
  return (
    <Breadcrumb separator={<ChevronRight className="size-3.5" />} variant="solid">
      <Breadcrumb.Item href="#org">IdeasUI</Breadcrumb.Item>
      <Breadcrumb.Item href="#packages">packages</Breadcrumb.Item>
      <Breadcrumb.Item href="#components">components</Breadcrumb.Item>
      <Breadcrumb.Item isCurrent>
        <span className="max-w-[140px] truncate">breadcrumb-navigation.tsx</span>
      </Breadcrumb.Item>
    </Breadcrumb>
  );
}
