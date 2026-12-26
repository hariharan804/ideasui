'use client';

import type { JSX } from 'react';

import { Breadcrumb } from '@ideasui/react';

export function Collapsed(): JSX.Element {
  return (
    <Breadcrumb itemsAfterCollapse={2} itemsBeforeCollapse={1} maxItems={4} variant="solid">
      <Breadcrumb.Item href="#home">Home</Breadcrumb.Item>
      <Breadcrumb.Item href="#docs">Docs</Breadcrumb.Item>
      <Breadcrumb.Item href="#react">React</Breadcrumb.Item>
      <Breadcrumb.Item href="#components">Components</Breadcrumb.Item>
      <Breadcrumb.Item isCurrent>Breadcrumb</Breadcrumb.Item>
    </Breadcrumb>
  );
}
