'use client';

import type { JSX } from 'react';

import { Button, Spinner } from '@ideasui/react';

export function InButton(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button isDisabled variant="solid">
        <Spinner aria-label="Saving" color="current" size="xs" />
        Saving...
      </Button>
      <Button isDisabled variant="outline">
        <Spinner aria-label="Loading" color="current" size="xs" variant="dots" />
        Loading
      </Button>
    </div>
  );
}
