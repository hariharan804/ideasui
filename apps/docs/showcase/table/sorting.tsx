'use client';

import type { TableColumnDef, TableRowData } from '@ideasui/react';
import type { JSX } from 'react';

import { Table } from '@ideasui/react';

const COLUMNS: readonly TableColumnDef<TableRowData>[] = [
  { key: 'name', label: 'Name', allowsSorting: true },
  { key: 'role', label: 'Role', allowsSorting: true },
  { key: 'status', label: 'Status', allowsSorting: true },
  { key: 'email', label: 'Email', allowsSorting: true },
];

const ROWS: readonly TableRowData[] = [
  { id: '1', name: 'Ramya', role: 'Design Lead', status: 'Active', email: 'ramya@ideasui.com' },
  {
    id: '2',
    name: 'Maha',
    role: 'Product Manager',
    status: 'Inactive',
    email: 'maha@ideasui.com',
  },
  { id: '3', name: 'Darsani', role: 'CTO', status: 'Active', email: 'darsani@ideasui.com' },
  { id: '4', name: 'Mahitha', role: 'CFO', status: 'Active', email: 'mahitha@ideasui.com' },
  { id: '5', name: 'Anbu', role: 'CMO', status: 'On Leave', email: 'anbu@ideasui.com' },
  { id: '6', name: 'Dhanu Sri', role: 'QA Lead', status: 'Active', email: 'dhanusri@ideasui.com' },
  {
    id: '7',
    name: 'Deepak',
    role: 'Backend Engineer',
    status: 'Active',
    email: 'deepak@ideasui.com',
  },
];

export function Sorting(): JSX.Element {
  return <Table isHoverable columns={COLUMNS} rows={ROWS} variant="inset" />;
}
