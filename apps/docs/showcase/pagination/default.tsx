'use client';

import type { JSX } from 'react';

import { Pagination } from '@ideasui/react';

export function Default(): JSX.Element {
  return <Pagination defaultPage={3} total={12} />;
}
