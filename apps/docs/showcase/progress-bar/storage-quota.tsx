'use client';

import { HardDrive } from 'lucide-react';
import { Button, ProgressBar } from '@ideasui/react';

export function StorageQuota() {
  return (
    <div className="border-border-base bg-surface flex w-full max-w-lg flex-col gap-4 rounded-2xl border p-5 shadow-xs">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="bg-primary-subtle text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
            <HardDrive aria-hidden="true" className="size-5" />
          </div>
          <div>
            <p className="text-content-primary text-sm font-semibold">Workspace Storage</p>
            <p className="text-content-muted text-xs">78.4 GB of 100 GB used</p>
          </div>
        </div>
        <Button size="sm" variant="outline">
          Upgrade
        </Button>
      </div>

      <ProgressBar
        showValueLabel
        color="warning"
        label="Monthly usage"
        size="md"
        value={78.4}
        valueLabel="78%"
      />

      <div className="border-border-base grid grid-cols-3 gap-3 border-t pt-3 text-xs">
        <div>
          <span className="text-content-muted block">Media</span>
          <span className="text-content-primary font-semibold tabular-nums">42.1 GB</span>
        </div>
        <div>
          <span className="text-content-muted block">Documents</span>
          <span className="text-content-primary font-semibold tabular-nums">24.8 GB</span>
        </div>
        <div>
          <span className="text-content-muted block">Backups</span>
          <span className="text-content-primary font-semibold tabular-nums">11.5 GB</span>
        </div>
      </div>
    </div>
  );
}
