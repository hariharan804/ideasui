'use client';

import type { JSX } from 'react';

import { Link, Text } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div dir="rtl">
      <Text size="sm">
        اطلع على <Link href="#">دليل البدء السريع</Link> لمعرفة كيفية استخدام المكونات.
      </Text>
    </div>
  );
}
