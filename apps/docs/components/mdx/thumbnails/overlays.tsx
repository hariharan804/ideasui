'use client';

import type { ReactNode } from 'react';

import { Button } from '@ideasui/react';

export const overlayThumbnails: Readonly<Record<string, () => ReactNode>> = {
  modal: () => (
    <div className="border-border-base bg-surface-overlay flex w-full max-w-[180px] flex-col gap-2 rounded-xl border p-3 shadow-md">
      <div className="text-content-primary text-xs font-semibold">Confirm Action</div>
      <div className="text-content-muted text-[11px]">Are you sure you want to continue?</div>
      <div className="flex justify-end gap-1.5 pt-1">
        <Button size="xs" variant="ghost">
          Cancel
        </Button>
        <Button size="xs" variant="solid">
          OK
        </Button>
      </div>
    </div>
  ),
  'dropdown-menu': () => (
    <div className="border-border-base bg-surface-overlay flex w-full max-w-[168px] flex-col gap-0.5 rounded-xl border p-1.5 shadow-md">
      <div className="bg-surface-muted text-content-primary rounded-md px-2 py-1 text-[11px] font-medium">
        Edit item
      </div>
      <div className="text-content-secondary rounded-md px-2 py-1 text-[11px]">Duplicate</div>
      <div className="bg-border-base my-0.5 h-px" />
      <div className="text-danger rounded-md px-2 py-1 text-[11px]">Delete</div>
    </div>
  ),
  tooltip: () => (
    <div className="flex flex-col items-center gap-1.5">
      <div className="bg-neutral text-on-neutral relative rounded-lg px-2.5 py-1 text-[11px] font-medium shadow-md">
        Copy link
      </div>
      <Button size="xs" variant="outline">
        Hover me
      </Button>
    </div>
  ),
  popover: () => (
    <div className="flex flex-col items-center gap-1.5">
      <div className="border-border-base bg-surface-overlay flex w-full max-w-[164px] flex-col gap-1 rounded-xl border p-2.5 shadow-md">
        <div className="text-content-primary text-[11px] font-semibold">Filters</div>
        <div className="bg-surface-muted h-4 rounded-md" />
      </div>
      <Button size="xs" variant="outline">
        Open
      </Button>
    </div>
  ),
};
