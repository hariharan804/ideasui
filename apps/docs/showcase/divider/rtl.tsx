'use client';

import type { JSX } from 'react';

import { Divider, Text } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div className="flex max-w-sm flex-col gap-3" dir="rtl">
      <Text size="sm">القسم الأول</Text>
      <Divider label="أو" />
      <Text size="sm">القسم الثاني</Text>
    </div>
  );
}
