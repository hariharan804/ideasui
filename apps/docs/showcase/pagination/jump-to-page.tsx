'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, InputField, Pagination } from '@ideasui/react';

const TOTAL_PAGES = 20;

export function JumpToPage(): JSX.Element {
  const [page, setPage] = useState(1);
  const [inputValue, setInputValue] = useState('1');

  const handleJump = (): void => {
    const parsed = Number.parseInt(inputValue, 10);

    if (Number.isNaN(parsed)) {
      return;
    }

    const clamped = Math.min(TOTAL_PAGES, Math.max(1, parsed));

    setPage(clamped);
    setInputValue(String(clamped));
  };

  return (
    <div className="border-border-base bg-surface flex w-full flex-wrap items-center justify-between gap-4 rounded-xl border px-4 py-3">
      <Pagination
        page={page}
        size="sm"
        total={TOTAL_PAGES}
        variant="bordered"
        onChange={(nextPage) => {
          setPage(nextPage);
          setInputValue(String(nextPage));
        }}
      />
      <form
        className="flex items-center gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          handleJump();
        }}
      >
        <InputField
          aria-label="Go to page number"
          className="w-20"
          max={TOTAL_PAGES}
          min={1}
          size="sm"
          type="number"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
        />
        <Button size="sm" type="submit" variant="outline">
          Go
        </Button>
      </form>
    </div>
  );
}
