'use client';

import type { JSX } from 'react';

import { Spinner } from '@ideasui/react';

export function WithDescription(): JSX.Element {
  return (
    <Spinner
      description="Fetching the latest analytics for your workspace."
      label="Loading dashboard"
      labelPlacement="end"
      size="lg"
      variant="dual-ring"
    />
  );
}
