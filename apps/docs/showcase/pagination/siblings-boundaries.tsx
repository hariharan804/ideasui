'use client';

import type { JSX } from 'react';

import { Pagination } from '@ideasui/react';

export function SiblingsBoundaries(): JSX.Element {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <span className="text-content-muted text-xs font-medium">
          siblings=0, boundaries=1 (compact range)
        </span>
        <Pagination boundaries={1} defaultPage={10} siblings={0} total={20} />
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-content-muted text-xs font-medium">
          siblings=1, boundaries=1 (default)
        </span>
        <Pagination boundaries={1} defaultPage={10} siblings={1} total={20} />
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-content-muted text-xs font-medium">
          siblings=2, boundaries=2 (expanded range)
        </span>
        <Pagination boundaries={2} defaultPage={10} siblings={2} total={20} />
      </div>
    </div>
  );
}
