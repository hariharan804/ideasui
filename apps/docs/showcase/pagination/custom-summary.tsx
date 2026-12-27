'use client';

import type { PaginationSummaryInfo } from '@ideasui/react';
import type { JSX } from 'react';

import { Pagination } from '@ideasui/react';

function renderSummary({
  start,
  end,
  totalRecords,
  page,
  total,
}: PaginationSummaryInfo): JSX.Element {
  return (
    <span>
      Records{' '}
      <strong className="text-content-primary">
        {start}–{end}
      </strong>{' '}
      of <strong className="text-content-primary">{totalRecords}</strong> · Page {page} of {total}
    </span>
  );
}

export function CustomSummary(): JSX.Element {
  return (
    <div className="border-border-base bg-surface w-full rounded-xl border px-4 py-3">
      <Pagination
        showLabels
        showSummary
        defaultPage={2}
        defaultPageSize={25}
        formatSummary={renderSummary}
        layout="split"
        totalRecords={240}
        variant="minimal"
      />
    </div>
  );
}
