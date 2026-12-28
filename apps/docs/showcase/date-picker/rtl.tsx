'use client';

import { useState } from 'react';
import { Chip, DatePicker, type CalendarDate } from '@ideasui/react';

export function Rtl() {
  const [date, setDate] = useState<CalendarDate | null>(null);

  return (
    <div
      className="border-border-base bg-surface w-full max-w-sm rounded-2xl border p-5 shadow-xs"
      dir="rtl"
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <p className="text-content-primary text-sm font-semibold">حجز الرحلة</p>
        <Chip color={date ? 'primary' : 'neutral'} size="sm" variant="soft">
          {date ? date.toString() : 'غير محدد'}
        </Chip>
      </div>

      <DatePicker
        description="اختر تاريخ المغادرة المناسب مع انعكاس كامل للواجهة."
        label="تاريخ المغادرة"
        locale="ar-SA"
        placeholder="اختر تاريخاً"
        value={date}
        onChange={setDate}
      />
    </div>
  );
}
