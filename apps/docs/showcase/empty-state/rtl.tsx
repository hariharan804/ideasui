'use client';

import { FolderOpen } from 'lucide-react';
import { Button, EmptyState } from '@ideasui/react';

export function Rtl() {
  return (
    <div className="w-full max-w-xl" dir="rtl">
      <EmptyState
        action={
          <>
            <Button color="primary">إنشاء مشروع</Button>
            <Button variant="outline">تعرف على المزيد</Button>
          </>
        }
        align="start"
        description="ابدأ بإنشاء مشروعك الأول لتنظيم المكونات والمستندات بسهولة."
        icon={<FolderOpen aria-hidden="true" />}
        title="لا توجد مشاريع بعد"
        variant="surface"
      />
    </div>
  );
}
