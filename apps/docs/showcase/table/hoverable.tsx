'use client';

import type { TableColumnDef, TableRowData } from '@ideasui/react';
import type { JSX } from 'react';

import { useState } from 'react';
import { Table } from '@ideasui/react';

const COLUMNS: readonly TableColumnDef<TableRowData>[] = [
  { key: 'project', label: 'Project' },
  { key: 'owner', label: 'Owner' },
  { key: 'updated', label: 'Last updated', align: 'end' },
];

const ROWS: readonly TableRowData[] = [
  { id: '1', project: 'Design System', owner: 'Hariharan', updated: '2 min ago' },
  { id: '2', project: 'Mobile SDK', owner: 'Lavanya', updated: '10 min ago' },
  { id: '3', project: 'Analytics Engine', owner: 'Yuva', updated: '18 min ago' },
  { id: '4', project: 'Billing API', owner: 'Sunder', updated: '2 hours ago' },
  { id: '5', project: 'QA Automation', owner: 'Berlin', updated: '3 hours ago' },
];

export function Hoverable(): JSX.Element {
  const [selected, setSelected] = useState<string>('None');

  return (
    <div className="flex w-full flex-col gap-2">
      <Table
        isHoverable
        columns={COLUMNS}
        rows={ROWS}
        variant="inset"
        onRowClick={(row) => setSelected(String(row.project))}
      />
      <p className="text-content-muted text-xs">Selected row: {selected}</p>
    </div>
  );
}
