'use client';

import type { JSX } from 'react';

import { Pagination } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div dir="rtl">
      <Pagination
        showEdges
        showLabels
        showSummary
        aria-label="ترقيم الصفحات"
        defaultPage={2}
        layout="split"
        totalRecords={120}
        variant="bordered"
      />
    </div>
  );
}
