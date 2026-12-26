'use client';

import type { JSX } from 'react';

import { ArrowRight, ChevronRight, Dot } from 'lucide-react';
import { Breadcrumb } from '@ideasui/react';

export function Separators(): JSX.Element {
  return (
    <div className="flex flex-col gap-4">
      <Breadcrumb separator="/">
        <Breadcrumb.Item href="#home">Home</Breadcrumb.Item>
        <Breadcrumb.Item href="#docs">Docs</Breadcrumb.Item>
        <Breadcrumb.Item isCurrent>Slash</Breadcrumb.Item>
      </Breadcrumb>

      <Breadcrumb separator={<ChevronRight className="size-3.5" />}>
        <Breadcrumb.Item href="#home">Home</Breadcrumb.Item>
        <Breadcrumb.Item href="#docs">Docs</Breadcrumb.Item>
        <Breadcrumb.Item isCurrent>Chevron</Breadcrumb.Item>
      </Breadcrumb>

      <Breadcrumb separator={<ArrowRight className="size-3.5" />}>
        <Breadcrumb.Item href="#home">Home</Breadcrumb.Item>
        <Breadcrumb.Item href="#docs">Docs</Breadcrumb.Item>
        <Breadcrumb.Item isCurrent>Arrow</Breadcrumb.Item>
      </Breadcrumb>

      <Breadcrumb separator={<Dot className="size-4" />}>
        <Breadcrumb.Item href="#home">Home</Breadcrumb.Item>
        <Breadcrumb.Item href="#docs">Docs</Breadcrumb.Item>
        <Breadcrumb.Item isCurrent>Dot</Breadcrumb.Item>
      </Breadcrumb>
    </div>
  );
}
