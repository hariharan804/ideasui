'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Pagination } from '@ideasui/react';

export function LinkRouting(): JSX.Element {
  const [page, setPage] = useState(2);

  return (
    <div className="flex flex-col gap-3">
      <Pagination
        aria-label="Article archive pagination"
        getHref={(targetPage) => `#page-${targetPage}`}
        page={page}
        total={12}
        variant="outline"
        onChange={setPage}
      />
      <p className="text-content-secondary text-xs">
        Renders semantic{' '}
        <code className="text-content-primary">&lt;a href=&quot;#page-N&quot;&gt;</code> links for
        SSR and SEO-friendly pagination.
      </p>
    </div>
  );
}
