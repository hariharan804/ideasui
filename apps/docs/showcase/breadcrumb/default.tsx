'use client';

import type { JSX } from 'react';

import { Breadcrumb } from '@ideasui/react';

export function Default(): JSX.Element {
  return (
    <Breadcrumb>
      <Breadcrumb.Item href="#home">Home</Breadcrumb.Item>
      <Breadcrumb.Item href="#components">Components</Breadcrumb.Item>
      <Breadcrumb.Item isCurrent>Breadcrumb</Breadcrumb.Item>
    </Breadcrumb>
  );
}
