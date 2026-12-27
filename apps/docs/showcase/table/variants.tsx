'use client';

import type { TableColumnDef, TableRowData, TableVariant } from '@ideasui/react';
import type { JSX } from 'react';

import { Table } from '@ideasui/react';

const VARIANTS: readonly TableVariant[] = [
  'default',
  'inset',
  'floating',
  'glass',
  'soft',
  'bordered',
  'striped',
  'minimal',
  'elevated',
  'compact',
];

const COLUMNS: readonly TableColumnDef<TableRowData>[] = [
  { key: 'name', label: 'Name' },
  { key: 'role', label: 'Role' },
  { key: 'location', label: 'Location', align: 'end' },
];

const ROWS: readonly TableRowData[] = [
  { id: '1', name: 'Hariharan', role: 'Design Lead', location: 'Tiruvannamalai' },
  { id: '2', name: 'Lavanya', role: 'Product Manager', location: 'Chennai' },
  { id: '3', name: 'Yuva', role: 'Staff Engineer', location: 'Coimbatore' },
  { id: '4', name: 'Sunder', role: 'Backend Engineer', location: 'Trichy' },
  { id: '5', name: 'Berlin', role: 'QA Lead', location: 'Salem' },
];

export function Variants(): JSX.Element {
  return (
    <div className="flex w-full flex-col gap-6">
      {VARIANTS.map((variant) => (
        <div key={variant} className="flex flex-col gap-2">
          <p className="text-content-secondary text-xs font-semibold tracking-wide uppercase">
            {variant}
          </p>
          <Table columns={COLUMNS} rows={ROWS} variant={variant} />
        </div>
      ))}
    </div>
  );
}
