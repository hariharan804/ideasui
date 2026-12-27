'use client';

import type { TableColumnDef, TableRowData } from '@ideasui/react';
import type { JSX } from 'react';

import { Table } from '@ideasui/react';

const COLUMNS: readonly TableColumnDef<TableRowData>[] = [
  { key: 'name', label: 'Name' },
  { key: 'type', label: 'Type' },
  { key: 'modified', label: 'Date Modified' },
];

const ROWS: readonly TableRowData[] = [
  {
    id: 'documents',
    name: 'Documents',
    type: 'Directory',
    modified: '10/20/2025',
    children: [
      {
        id: 'project',
        name: 'Project',
        type: 'Directory',
        modified: '8/2/2025',
        children: [
          { id: 'weekly-report', name: 'Weekly Report', type: 'File', modified: '7/10/2025' },
          { id: 'budget', name: 'Budget', type: 'File', modified: '8/20/2025' },
        ],
      },
    ],
  },
  {
    id: 'photos',
    name: 'Photos',
    type: 'Directory',
    modified: '2/3/2026',
    children: [{ id: 'vacation', name: 'Vacation.jpg', type: 'File', modified: '2/3/2026' }],
  },
];

export function ExpandableRows(): JSX.Element {
  return (
    <Table
      isHoverable
      columns={COLUMNS}
      defaultExpandedKeys={new Set(['documents', 'project'])}
      rows={ROWS}
      treeColumn="name"
      variant="inset"
    />
  );
}
