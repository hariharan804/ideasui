'use client';

import { useState } from 'react';
import { Chip, TimePicker, formatTimeISO, type TimeValue } from '@ideasui/react';

export function Rtl() {
  const [value, setValue] = useState<TimeValue | null>({ hour: 11, minute: 30, second: 0 });

  return (
    <div
      className="border-border-base bg-surface w-full max-w-sm rounded-2xl border p-5 shadow-xs"
      dir="rtl"
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <p className="text-content-primary text-sm font-semibold">جدولة الاجتماع</p>
        <Chip color={value ? 'primary' : 'neutral'} size="sm" variant="soft">
          {value ? formatTimeISO(value) : 'غير محدد'}
        </Chip>
      </div>

      <TimePicker
        showPresets
        description="اختر وقت الاجتماع المناسب مع انعكاس كامل للواجهة."
        label="وقت الاجتماع"
        placeholder="اختر الوقت"
        value={value}
        onChange={setValue}
      />
    </div>
  );
}
