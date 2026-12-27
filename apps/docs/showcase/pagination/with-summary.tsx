'use client';

import type { JSX } from 'react';

import { Pagination } from '@ideasui/react';

export function WithSummary(): JSX.Element {
  return (
    <Pagination
      showLabels
      showSummary
      defaultPage={1}
      defaultPageSize={10}
      layout="split"
      siblings={1}
      totalRecords={120}
      variant="minimal"
    />
  );
}
