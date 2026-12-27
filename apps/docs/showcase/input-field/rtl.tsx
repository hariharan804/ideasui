'use client';

import type { JSX } from 'react';

import { InputField } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div className="flex max-w-sm flex-col gap-4" dir="rtl">
      <InputField
        description="أدخل بريدك الإلكتروني للتواصل"
        label="البريد الإلكتروني"
        placeholder="name@example.com"
        type="email"
      />
      <InputField isRequired label="الاسم الكامل" placeholder="محمد أحمد" />
    </div>
  );
}
