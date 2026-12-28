'use client';

import { TimeClock } from '@ideasui/react';

export function Rtl() {
  return (
    <div className="flex flex-col items-center" dir="rtl">
      <TimeClock showNowButton defaultValue="09:30" />
    </div>
  );
}
