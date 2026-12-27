'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, InputField, Popover, Select, Switch } from '@ideasui/react';

const STATUSES = [
  { id: 'active', label: 'Active' },
  { id: 'pending', label: 'Pending Review' },
  { id: 'archived', label: 'Archived' },
];

export function Form(): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);
  const [includeArchived, setIncludeArchived] = useState(false);

  return (
    <Popover
      hasFooterDivider
      hasHeaderDivider
      showArrow
      description="Narrow down matching records."
      footer={
        <>
          <Button size="sm" variant="ghost" onPress={() => setIsOpen(false)}>
            Reset
          </Button>
          <Button size="sm" variant="solid" onPress={() => setIsOpen(false)}>
            Apply
          </Button>
        </>
      }
      isOpen={isOpen}
      size="md"
      title="Filter results"
      trigger={<Button variant="outline">Filters</Button>}
      onOpenChange={setIsOpen}
    >
      <div className="flex flex-col gap-3">
        <InputField label="Keyword" placeholder="Search projects..." size="sm" />
        <Select defaultSelectedKey="active" items={STATUSES} label="Status" size="sm" />
        <Switch isSelected={includeArchived} size="sm" onChange={setIncludeArchived}>
          Include archived items
        </Switch>
      </div>
    </Popover>
  );
}
