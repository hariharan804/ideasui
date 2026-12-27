'use client';

import type { JSX } from 'react';

import { Pagination } from '@ideasui/react';

export function Controls(): JSX.Element {
  return <Pagination loop showControls showEdges defaultPage={1} total={10} />;
}
