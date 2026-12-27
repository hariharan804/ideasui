'use client';

import type { JSX } from 'react';

import { Checkbox, CheckboxGroup, CheckboxGroupLabel } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div className="max-w-sm" dir="rtl">
      <CheckboxGroup defaultValue={['email']}>
        <CheckboxGroupLabel>تفضيلات الإشعارات</CheckboxGroupLabel>
        <Checkbox value="email">البريد الإلكتروني</Checkbox>
        <Checkbox value="sms">الرسائل القصيرة</Checkbox>
        <Checkbox value="push">إشعارات التطبيق</Checkbox>
      </CheckboxGroup>
    </div>
  );
}
