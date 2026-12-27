'use client';

import type { JSX } from 'react';

import { Spinner } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center gap-8" dir="rtl">
      <Spinner
        description="يرجى الانتظار قليلاً..."
        label="جاري التحميل"
        labelPlacement="end"
        variant="ring"
      />
      <Spinner label="جاري المزامنة" labelPlacement="start" variant="dots" />
    </div>
  );
}
