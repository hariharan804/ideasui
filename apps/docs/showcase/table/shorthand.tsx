'use client';

import type { TableColumnDef, TableRowData } from '@ideasui/react';
import type { JSX } from 'react';

import { Chip, Table } from '@ideasui/react';

const COLUMNS: readonly TableColumnDef<TableRowData>[] = [
  { key: 'name', label: 'Name' },
  { key: 'role', label: 'Role' },
  { key: 'department', label: 'Department' },
  { key: 'status', label: 'Status', align: 'end' },
];

const ROWS: readonly TableRowData[] = [
  {
    id: '1',
    name: 'Hariharan',
    role: 'Design Lead',
    department: 'Product',
    status: (
      <Chip color="success" size="sm" variant="soft">
        Active
      </Chip>
    ),
  },
  {
    id: '2',
    name: 'Lavanya',
    role: 'Product Manager',
    department: 'Growth',
    status: (row) => (
      <Chip color="warning" size="sm" variant="soft">
        Invited · {String(row.department)}
      </Chip>
    ),
  },
  {
    id: '3',
    name: 'Yuva',
    role: 'Staff Engineer',
    department: 'Platform',
    status: (
      <Chip color="neutral" size="sm" variant="soft">
        Offline
      </Chip>
    ),
  },
  {
    id: '4',
    name: 'Sunder',
    role: 'Backend Engineer',
    department: 'Infrastructure',
    status: (
      <Chip color="success" size="sm" variant="soft">
        Active
      </Chip>
    ),
  },
  {
    id: '5',
    name: 'Berlin',
    role: 'QA Lead',
    department: 'Quality',
    status: (
      <Chip color="success" size="sm" variant="soft">
        Active
      </Chip>
    ),
  },
];

export function Shorthand(): JSX.Element {
  return (
    <Table
      isHoverable
      caption="Recent team members"
      columns={COLUMNS}
      rows={ROWS}
      variant="inset"
    />
  );
}
