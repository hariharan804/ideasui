'use client';

import type { JSX } from 'react';

import { Pagination } from '@ideasui/react';

const LAYOUTS = ['default', 'split', 'centered'] as const;

export function Layouts(): JSX.Element {
  return (
    <div className="flex w-full flex-col gap-5">
      {LAYOUTS.map((layout) => (
        <div key={layout} className="flex flex-col gap-2">
          <span className="text-content-muted text-xs font-medium uppercase">{layout}</span>
          <div className="border-border-base bg-surface rounded-lg border px-4 py-3">
            <Pagination
              showSummary
              defaultPage={2}
              layout={layout}
              totalRecords={120}
              variant="minimal"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
