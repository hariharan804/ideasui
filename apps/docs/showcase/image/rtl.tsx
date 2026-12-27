'use client';

import type { JSX } from 'react';

import { Image, Text } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div className="flex max-w-sm items-center gap-4" dir="rtl">
      <Image
        alt="صورة توضيحية"
        className="size-20 shrink-0"
        radius="lg"
        src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=240&q=80"
      />
      <div>
        <Text weight="semibold">تصميم حديث</Text>
        <Text color="secondary" size="sm">
          محاذاة طبيعية للصورة والنص في وضع RTL.
        </Text>
      </div>
    </div>
  );
}
