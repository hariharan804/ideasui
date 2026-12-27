'use client';

import type { JSX } from 'react';

import { Accordion } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div className="max-w-md" dir="rtl">
      <Accordion
        items={[
          {
            id: 'q1',
            title: 'ما هي IdeasUI؟',
            content:
              'مكتبة مكونات React حديثة تدعم الوصول الكامل واتجاه الكتابة من اليمين إلى اليسار.',
          },
          {
            id: 'q2',
            title: 'هل تدعم الوضع الداكن؟',
            content: 'نعم، تتكيف جميع الألوان الدلالية تلقائياً عبر متغيرات OKLCH.',
          },
        ]}
      />
    </div>
  );
}
