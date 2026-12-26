'use client';

import type { JSX } from 'react';

import { ChevronRight, FileText, Folder, Home } from 'lucide-react';
import { Breadcrumb } from '@ideasui/react';

export function Icons(): JSX.Element {
  return (
    <Breadcrumb separator={<ChevronRight className="size-3.5" />} variant="bordered">
      <Breadcrumb.Item href="#home" startContent={<Home className="size-3.5" />}>
        Home
      </Breadcrumb.Item>
      <Breadcrumb.Item href="#components" startContent={<Folder className="size-3.5" />}>
        Components
      </Breadcrumb.Item>
      <Breadcrumb.Item isCurrent startContent={<FileText className="size-3.5" />}>
        Breadcrumb
      </Breadcrumb.Item>
    </Breadcrumb>
  );
}
