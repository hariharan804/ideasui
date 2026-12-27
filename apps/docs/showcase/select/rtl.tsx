'use client';

import type { JSX } from 'react';

import { Select } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div className="max-w-xs" dir="rtl">
      <Select defaultSelectedKey="ar" label="اللغة المفضلة" placeholder="اختر لغة">
        <Select.Option id="ar">العربية</Select.Option>
        <Select.Option id="en">English</Select.Option>
        <Select.Option id="fr">Français</Select.Option>
      </Select>
    </div>
  );
}
