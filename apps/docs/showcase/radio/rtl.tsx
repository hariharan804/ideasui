'use client';

import type { JSX } from 'react';

import { Radio, RadioGroup, RadioGroupLabel } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div className="max-w-sm" dir="rtl">
      <RadioGroup defaultValue="pro">
        <RadioGroupLabel>اختر الخطة</RadioGroupLabel>
        <Radio value="starter">أساسية</Radio>
        <Radio value="pro">احترافية</Radio>
        <Radio value="enterprise">مؤسسات</Radio>
      </RadioGroup>
    </div>
  );
}
