'use client';

import type { TableColumnDef, TableRowData } from '@ideasui/react';
import type { JSX } from 'react';

import { Button, Chip, Table } from '@ideasui/react';

const COLUMNS: readonly TableColumnDef<TableRowData>[] = [
  { key: 'id', label: 'ID', fixed: 'start', width: '92px' },
  { key: 'name', label: 'Name', fixed: 'start', width: '118px' },
  { key: 'role', label: 'Role', minWidth: '150px' },
  { key: 'department', label: 'Department', minWidth: '140px' },
  { key: 'location', label: 'Location', minWidth: '140px' },
  { key: 'email', label: 'Email', minWidth: '185px' },
  { key: 'status', label: 'Status', minWidth: '108px' },
  {
    key: 'actions',
    label: 'Actions',
    fixed: 'end',
    align: 'end',
    width: '96px',
    render: () => (
      <Button size="sm" variant="ghost">
        Manage
      </Button>
    ),
  },
];

const ROWS: readonly TableRowData[] = [
  {
    id: 'EMP-001',
    name: 'Hariharan',
    role: 'Design Lead',
    department: 'Product & Design',
    location: 'Tiruvannamalai',
    email: 'hari@ideasui.com',
    status: (
      <Chip color="success" size="sm" variant="soft">
        Active
      </Chip>
    ),
  },
  {
    id: 'EMP-002',
    name: 'Lavanya',
    role: 'Product Manager',
    department: 'Growth',
    location: 'Chennai',
    email: 'lavanya@ideasui.com',
    status: (
      <Chip color="success" size="sm" variant="soft">
        Active
      </Chip>
    ),
  },
  {
    id: 'EMP-003',
    name: 'Yuva',
    role: 'Staff Engineer',
    department: 'Platform',
    location: 'Coimbatore',
    email: 'yuva@ideasui.com',
    status: (
      <Chip color="warning" size="sm" variant="soft">
        On Leave
      </Chip>
    ),
  },
  {
    id: 'EMP-004',
    name: 'Sunder',
    role: 'Backend Engineer',
    department: 'Infrastructure',
    location: 'Trichy',
    email: 'sunder@ideasui.com',
    status: (
      <Chip color="success" size="sm" variant="soft">
        Active
      </Chip>
    ),
  },
  {
    id: 'EMP-005',
    name: 'Berlin',
    role: 'QA Lead',
    department: 'Quality',
    location: 'Salem',
    email: 'berlin@ideasui.com',
    status: (
      <Chip color="success" size="sm" variant="soft">
        Active
      </Chip>
    ),
  },
];

export function PinnedColumns(): JSX.Element {
  return (
    <div className="flex w-full flex-col gap-2">
      <Table
        isHoverable
        columns={COLUMNS}
        rows={ROWS}
        selectionMode="multiple"
        size="sm"
        variant="inset"
      />
      <p className="text-content-muted pt-1 text-xs">
        Scroll horizontally — ID, Name (start), and Actions (end) stay pinned with zero edge gap.
      </p>
    </div>
  );
}
