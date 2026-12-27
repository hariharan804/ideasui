'use client';

import type { JSX } from 'react';

import { Text } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div className="max-w-sm space-y-1.5" dir="rtl">
      <Text size="lg" weight="semibold">
        عنوان تجريبي باللغة العربية
      </Text>
      <Text color="secondary" size="sm">
        تتحاذى النصوص تلقائياً من اليمين إلى اليسار باستخدام الخصائص المنطقية في CSS.
      </Text>
    </div>
  );
}
