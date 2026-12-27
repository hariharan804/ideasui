'use client';

import type { TableColumnDef, TableRowData, TableSize } from '@ideasui/react';
import type { JSX } from 'react';

import { Table } from '@ideasui/react';

const SIZES: readonly TableSize[] = ['sm', 'md', 'lg'];

const COLUMNS: readonly TableColumnDef<TableRowData>[] = [
  { key: 'service', label: 'Service' },
  { key: 'region', label: 'Region' },
  { key: 'latency', label: 'Latency', align: 'end' },
];

const ROWS: readonly TableRowData[] = [
  { id: '1', service: 'API Gateway', region: 'us-east-1', latency: '18 ms' },
  { id: '2', service: 'Auth Worker', region: 'eu-west-1', latency: '24 ms' },
];

export function Sizes(): JSX.Element {
  return (
    <div className="flex w-full flex-col gap-6">
      {SIZES.map((size) => (
        <div key={size} className="flex flex-col gap-2">
          <p className="text-content-secondary text-xs font-semibold tracking-wide uppercase">
            Size: {size}
          </p>
          <Table columns={COLUMNS} rows={ROWS} size={size} />
        </div>
      ))}
    </div>
  );
}
