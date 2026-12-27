'use client';

import type { JSX } from 'react';

import { Breadcrumb } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div dir="rtl">
      <Breadcrumb
        items={[
          { label: 'الرئيسية', href: '#' },
          { label: 'المكونات', href: '#' },
          { label: 'مسار التنقل', isCurrent: true },
        ]}
      />
    </div>
  );
}
