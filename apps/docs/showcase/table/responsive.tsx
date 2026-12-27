'use client';

import type { TableColumnDef, TableRowData } from '@ideasui/react';
import type { JSX } from 'react';

import { Table } from '@ideasui/react';

const COLUMNS: readonly TableColumnDef<TableRowData>[] = [
  { key: 'id', label: 'Order ID', minWidth: '120px' },
  { key: 'customer', label: 'Customer', minWidth: '160px' },
  { key: 'email', label: 'Email', minWidth: '200px' },
  { key: 'plan', label: 'Plan', minWidth: '120px' },
  { key: 'region', label: 'Region', minWidth: '120px' },
  { key: 'amount', label: 'Amount', align: 'end', minWidth: '120px' },
];

const ROWS: readonly TableRowData[] = [
  {
    id: 'ORD-9041',
    customer: 'Hariharan',
    email: 'hari@ideasui.com',
    plan: 'Enterprise',
    region: 'Tiruvannamalai',
    amount: '₹12,000',
  },
  {
    id: 'ORD-9042',
    customer: 'Lavanya',
    email: 'lavanya@ideasui.com',
    plan: 'Enterprise',
    region: 'Chennai',
    amount: '₹9,800',
  },
  {
    id: 'ORD-9043',
    customer: 'Yuva',
    email: 'yuva@ideasui.com',
    plan: 'Pro',
    region: 'Coimbatore',
    amount: '₹3,400',
  },
  {
    id: 'ORD-9044',
    customer: 'Sunder',
    email: 'sunder@ideasui.com',
    plan: 'Pro',
    region: 'Trichy',
    amount: '₹4,200',
  },
  {
    id: 'ORD-9045',
    customer: 'Berlin',
    email: 'berlin@ideasui.com',
    plan: 'Team',
    region: 'Salem',
    amount: '₹6,500',
  },
];

export function Responsive(): JSX.Element {
  return (
    <div className="w-full max-w-md">
      <Table columns={COLUMNS} rows={ROWS} variant="bordered" />
    </div>
  );
}
