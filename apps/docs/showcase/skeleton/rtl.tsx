'use client';

import type { JSX } from 'react';

import { Skeleton, SkeletonAvatar, SkeletonText } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div className="flex max-w-sm items-center gap-3" dir="rtl">
      <SkeletonAvatar size="md" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-3.5 w-1/2" />
        <SkeletonText lines={2} />
      </div>
    </div>
  );
}
