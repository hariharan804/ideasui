'use client';

import { Stepper } from '@ideasui/react';

export function Rtl() {
  return (
    <div className="w-full max-w-2xl" dir="rtl">
      <Stepper
        activeStep={1}
        steps={[
          { id: '1', title: 'الحساب', description: 'إنشاء البيانات' },
          { id: '2', title: 'الدفع', description: 'تفاصيل الفوترة' },
          { id: '3', title: 'المراجعة', description: 'تأكيد الطلب' },
        ]}
      />
    </div>
  );
}
