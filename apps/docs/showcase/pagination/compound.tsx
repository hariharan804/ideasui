'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { getPaginationRange, Pagination } from '@ideasui/react';

const TOTAL_PAGES = 10;

export function Compound(): JSX.Element {
  const [page, setPage] = useState(4);
  const range = getPaginationRange(TOTAL_PAGES, page, 1, 1).map((token, position) => ({
    key: typeof token === 'number' ? `page-slot-${position + 1}` : token,
    token,
  }));

  return (
    <Pagination
      aria-label="Search results pagination"
      className="flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between"
      page={page}
      total={TOTAL_PAGES}
      onChange={setPage}
    >
      <Pagination.Info>
        Page {page} of {TOTAL_PAGES}
      </Pagination.Info>
      <Pagination.List>
        <Pagination.Previous />
        {range.map(({ key, token }) =>
          typeof token === 'number' ? (
            <Pagination.Item key={key} page={token} />
          ) : (
            <Pagination.Ellipsis key={key} />
          ),
        )}
        <Pagination.Next />
      </Pagination.List>
    </Pagination>
  );
}
