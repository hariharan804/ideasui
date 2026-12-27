'use client';

import { SearchX } from 'lucide-react';
import { Button, EmptyState, Table } from '@ideasui/react';

export function InTable() {
  return (
    <div className="w-full max-w-2xl">
      <Table
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'role', label: 'Role' },
          { key: 'location', label: 'Location' },
        ]}
        emptyContent={
          <EmptyState
            action={
              <Button size="sm" variant="outline">
                Clear filters
              </Button>
            }
            description="No team members match your current filter criteria."
            icon={<SearchX aria-hidden="true" />}
            size="sm"
            title="No matching results"
            variant="minimal"
          />
        }
        rows={[]}
        variant="inset"
      />
    </div>
  );
}
