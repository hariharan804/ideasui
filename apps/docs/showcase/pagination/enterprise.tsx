'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Pagination } from '@ideasui/react';

const TOTAL_RECORDS = 248;

export function Enterprise(): JSX.Element {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  return (
    <div className="border-border-base bg-surface w-full rounded-xl border px-4 py-3">
      <Pagination
        showEdges
        showPageSize
        showSummary
        layout="split"
        page={page}
        pageSize={pageSize}
        pageSizeOptions={[10, 20, 50, 100]}
        size="sm"
        totalRecords={TOTAL_RECORDS}
        variant="bordered"
        onChange={setPage}
        onPageSizeChange={setPageSize}
      />
    </div>
  );
}
