'use client';

import { DateRangePicker } from '@ideasui/react';

export function Rtl() {
  return (
    <div className="mx-auto w-full max-w-sm" dir="rtl">
      <DateRangePicker
        defaultFocusedDate="2026-12-01"
        description="يتم عكس التخطيط وتنسيق النطاق تلقائياً."
        label="فترة الحجز"
        locale="ar-SA"
        placeholder="اختر نطاق التاريخ"
      />
    </div>
  );
}
