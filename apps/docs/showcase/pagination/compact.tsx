'use client';

import type { JSX } from 'react';

import { Pagination } from '@ideasui/react';

export function Compact(): JSX.Element {
  return <Pagination isCompact showEdges defaultPage={4} total={12} />;
}
