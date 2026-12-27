'use client';

import type { TableColumnDef, TableRowData } from '@ideasui/react';
import type { JSX } from 'react';

import { Table } from '@ideasui/react';

const COLUMNS: readonly TableColumnDef<TableRowData>[] = [
  { key: 'id', label: 'ID', width: '100px' },
  { key: 'event', label: 'Event' },
  { key: 'actor', label: 'Actor' },
  { key: 'timestamp', label: 'Time', align: 'end' },
];

const ACTORS = ['Hariharan', 'Lavanya', 'Yuva', 'Sunder', 'Berlin'] as const;

const ROWS: readonly TableRowData[] = Array.from({ length: 12 }, (_, index) => ({
  id: `LOG-${String(index + 1).padStart(3, '0')}`,
  event: index % 2 === 0 ? 'Deployment succeeded' : 'Config updated',
  actor: ACTORS[index % ACTORS.length],
  timestamp: `${index + 2} min ago`,
}));

export function StickyHeader(): JSX.Element {
  return (
    <Table
      isHoverable
      isStickyHeader
      columns={COLUMNS}
      maxHeight={260}
      rows={ROWS}
      variant="inset"
    />
  );
}
