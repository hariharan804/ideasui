'use client';

import { Alert, Button } from '@ideasui/react';

export function Rtl() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-3" dir="rtl">
      <Alert
        isDismissable
        action={
          <Button color="warning" size="sm" variant="solid">
            ترقية الخطة
          </Button>
        }
        className="shadow-xs"
        description="لقد استخدم فريقك 92٪ من مساحة التخزين الشهرية المتاحة."
        status="warning"
        title="مساحة التخزين ممتلئة تقريباً"
        variant="accent"
      />
      <Alert
        description="تم نشر الإصدار الجديد بنجاح في جميع المناطق دون أخطاء."
        status="success"
        title="تم النشر بنجاح"
        variant="bordered"
      />
    </div>
  );
}
