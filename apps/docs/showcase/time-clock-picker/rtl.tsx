'use client';

import { TimeClockPicker } from '@ideasui/react';

export function Rtl() {
  return (
    <div className="mx-auto w-full max-w-xs" dir="rtl">
      <TimeClockPicker
        showNowButton
        defaultValue="09:30"
        description="يتم عكس التخطيط مع بقاء عقارب الساعة باتجاه عقارب الساعة."
        label="وقت التنبيه"
        placeholder="اختر الوقت"
      />
    </div>
  );
}
