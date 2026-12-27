'use client';

import type { TableColumnDef, TableRowData } from '@ideasui/react';
import type { JSX } from 'react';

import { useState } from 'react';
import { Button, Spinner, Table } from '@ideasui/react';

const COLUMNS: readonly TableColumnDef<TableRowData>[] = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role', align: 'end' },
];

export function Empty(): JSX.Element {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex gap-2">
        <Button size="sm" variant="outline" onPress={() => setIsLoading((prev) => !prev)}>
          {isLoading ? 'Show empty state' : 'Show loading state'}
        </Button>
      </div>
      <Table
        columns={COLUMNS}
        emptyContent="No matching team members found. Try adjusting your filters."
        isLoading={isLoading}
        loadingContent={<Spinner label="Loading team members..." size="sm" />}
        rows={[]}
        variant="inset"
      />
    </div>
  );
}
