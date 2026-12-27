'use client';

import type { TableColumnDef, TableRowData } from '@ideasui/react';
import type { JSX } from 'react';

import { useMemo, useState } from 'react';
import { Chip, Pagination, Table } from '@ideasui/react';

const COLUMNS: readonly TableColumnDef<TableRowData>[] = [
  { key: 'id', label: 'ID', width: '92px' },
  { key: 'name', label: 'Customer', minWidth: '140px' },
  { key: 'plan', label: 'Plan', width: '110px' },
  { key: 'status', label: 'Status', align: 'end', width: '100px' },
];

const CUSTOMER_NAMES = [
  'Ramya',
  'Maha',
  'Darsani',
  'Mahitha',
  'Anbu',
  'Dhanu Sri',
  'Deepak',
] as const;

const ALL_ROWS: readonly TableRowData[] = Array.from({ length: 42 }, (_, index) => {
  const isActive = index % 3 !== 0;

  return {
    id: `USR-${String(index + 1).padStart(3, '0')}`,
    name: `${CUSTOMER_NAMES[index % CUSTOMER_NAMES.length]} ${Math.floor(index / CUSTOMER_NAMES.length) + 1}`,
    plan: index % 2 === 0 ? 'Enterprise' : 'Pro',
    status: (
      <Chip color={isActive ? 'success' : 'warning'} size="sm" variant="soft">
        {isActive ? 'Active' : 'Trial'}
      </Chip>
    ),
  };
});

export function WithPagination(): JSX.Element {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const visibleRows = useMemo(() => {
    const start = (page - 1) * pageSize;

    return ALL_ROWS.slice(start, start + pageSize);
  }, [page, pageSize]);

  return (
    <div className="flex w-full flex-col gap-3">
      <Table isHoverable columns={COLUMNS} rows={visibleRows} size="sm" variant="inset" />
      <div className="px-1">
        <Pagination
          showPageSize
          showSummary
          layout="split"
          page={page}
          pageSize={pageSize}
          pageSizeOptions={[5, 10, 20]}
          size="sm"
          totalRecords={ALL_ROWS.length}
          onChange={setPage}
          onPageSizeChange={setPageSize}
        />
      </div>
    </div>
  );
}
