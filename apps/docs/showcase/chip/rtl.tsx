'use client';

import type { JSX } from 'react';

import { Chip } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center gap-2" dir="rtl">
      <Chip color="primary">جديد</Chip>
      <Chip color="success" variant="soft">
        مكتمل
      </Chip>
      <Chip color="warning" variant="outline">
        قيد المراجعة
      </Chip>
    </div>
  );
}
