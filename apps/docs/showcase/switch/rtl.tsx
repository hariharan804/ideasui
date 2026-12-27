'use client';

import type { JSX } from 'react';

import { Switch } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div className="flex max-w-sm flex-col gap-3" dir="rtl">
      <Switch defaultSelected>تفعيل الإشعارات</Switch>
      <Switch>الوضع الليلي التلقائي</Switch>
    </div>
  );
}
