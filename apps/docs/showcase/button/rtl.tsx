'use client';

import type { JSX } from 'react';

import { Button } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center gap-3" dir="rtl">
      <Button color="primary">حفظ التغييرات</Button>
      <Button color="secondary" variant="outline">
        إلغاء
      </Button>
      <Button color="danger" variant="soft">
        حذف
      </Button>
    </div>
  );
}
