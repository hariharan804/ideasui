'use client';

import type { JSX } from 'react';

import { Pagination } from '@ideasui/react';

export function Disabled(): JSX.Element {
  return <Pagination isDisabled showEdges defaultPage={2} total={8} />;
}
