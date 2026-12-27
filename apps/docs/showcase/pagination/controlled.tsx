'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, Pagination } from '@ideasui/react';

export function Controlled(): JSX.Element {
  const [page, setPage] = useState(3);
  const total = 15;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-content-secondary text-sm">
          Active page: <strong className="text-content-primary">{page}</strong> / {total}
        </span>
        <Button size="xs" variant="outline" onPress={() => setPage(1)}>
          Reset to 1
        </Button>
      </div>
      <Pagination page={page} total={total} onChange={setPage} />
    </div>
  );
}
