'use client';

import type { TableColumnDef, TableRowData } from '@ideasui/react';
import type { JSX } from 'react';

import { Table } from '@ideasui/react';

const COLUMNS: readonly TableColumnDef<TableRowData>[] = [
  { key: 'office', label: 'Office', allowsResizing: true, width: '160px', minWidth: '120px' },
  { key: 'city', label: 'City', allowsResizing: true, width: '130px', minWidth: '100px' },
  { key: 'team', label: 'Department', allowsResizing: true, width: '150px', minWidth: '110px' },
  { key: 'lead', label: 'Lead Email', allowsResizing: true, minWidth: '160px' },
];

const ROWS: readonly TableRowData[] = [
  {
    id: '1',
    office: 'Tiruvannamalai HQ',
    city: 'Tiruvannamalai',
    team: 'Product & Design',
    lead: 'hari@ideasui.com',
  },
  {
    id: '2',
    office: 'Chennai Hub',
    city: 'Chennai',
    team: 'Growth',
    lead: 'lavanya@ideasui.com',
  },
  {
    id: '3',
    office: 'Coimbatore Lab',
    city: 'Coimbatore',
    team: 'Engineering',
    lead: 'yuva@ideasui.com',
  },
  {
    id: '4',
    office: 'Trichy Desk',
    city: 'Trichy',
    team: 'Finance',
    lead: 'sunder@ideasui.com',
  },
  {
    id: '5',
    office: 'Salem Node',
    city: 'Salem',
    team: 'Quality',
    lead: 'berlin@ideasui.com',
  },
];

export function ColumnResizing(): JSX.Element {
  return (
    <div className="flex w-full flex-col gap-2">
      <Table isHoverable columns={COLUMNS} rows={ROWS} size="sm" variant="inset" />
      <p className="text-content-muted text-xs">
        Hover and drag the border between any two column headers to resize its width.
      </p>
    </div>
  );
}
