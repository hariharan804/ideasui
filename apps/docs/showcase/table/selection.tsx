'use client';

import type { TableColumnDef, TableRowData } from '@ideasui/react';
import type { JSX } from 'react';

import { useState } from 'react';
import { Table } from '@ideasui/react';

const COLUMNS: readonly TableColumnDef<TableRowData>[] = [
  { key: 'name', label: 'Name' },
  { key: 'role', label: 'Role' },
  { key: 'status', label: 'Status' },
  { key: 'email', label: 'Email' },
];

const ROWS: readonly TableRowData[] = [
  { id: 'hari', name: 'Hariharan', role: 'CEO', status: 'Active', email: 'hari@ideasui.com' },
  {
    id: 'lavanya',
    name: 'Lavanya',
    role: 'Product Manager',
    status: 'On Leave',
    email: 'lavanya@ideasui.com',
  },
  { id: 'yuva', name: 'Yuva', role: 'CTO', status: 'Active', email: 'yuva@ideasui.com' },
  { id: 'sunder', name: 'Sunder', role: 'CFO', status: 'Active', email: 'sunder@ideasui.com' },
  { id: 'berlin', name: 'Berlin', role: 'CMO', status: 'Active', email: 'berlin@ideasui.com' },
];

export function Selection(): JSX.Element {
  const [selectedKeys, setSelectedKeys] = useState<Set<string | number>>(new Set());

  return (
    <div className="flex w-full flex-col gap-3">
      <Table
        isHoverable
        columns={COLUMNS}
        rows={ROWS}
        selectedKeys={selectedKeys}
        selectionMode="multiple"
        variant="inset"
        onSelectionChange={setSelectedKeys}
      />
      <p className="text-content-muted text-sm">
        Selected:{' '}
        <span className="text-content-primary font-medium">
          {selectedKeys.size === 0 ? 'None' : [...selectedKeys].join(', ')}
        </span>
      </p>
    </div>
  );
}
