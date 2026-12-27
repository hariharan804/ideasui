'use client';

import { Button, Checkbox, Drawer, InputField } from '@ideasui/react';

export function Form() {
  return (
    <Drawer placement="end" size="md">
      <Drawer.Trigger>
        <Button variant="outline">Open Filters</Button>
      </Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Header>
          <Drawer.Title>Filter Team Members</Drawer.Title>
          <Drawer.Description>
            Refine visible rows across the workspace directory.
          </Drawer.Description>
        </Drawer.Header>
        <Drawer.Body>
          <div className="flex flex-col gap-4">
            <InputField label="Search" placeholder="Hariharan, Lavanya..." variant="outline" />
            <InputField
              label="Location"
              placeholder="Chennai, Tiruvannamalai..."
              variant="outline"
            />
            <div className="flex flex-col gap-2 pt-1">
              <span className="text-content-primary text-xs font-semibold">Status</span>
              <Checkbox defaultSelected size="sm">
                Active
              </Checkbox>
              <Checkbox defaultSelected size="sm">
                Invited
              </Checkbox>
              <Checkbox size="sm">Archived</Checkbox>
            </div>
          </div>
        </Drawer.Body>
        <Drawer.Footer>
          <Drawer.CloseButton
            aria-label="Reset filters"
            className="border-border-base h-9 w-auto rounded-lg border px-3 text-xs font-medium"
          >
            Reset
          </Drawer.CloseButton>
          <Button color="primary" size="sm">
            Apply filters
          </Button>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer>
  );
}
