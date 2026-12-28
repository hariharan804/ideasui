'use client';

import { Calendar } from '@ideasui/react';

export function Rtl() {
  return (
    <div className="flex flex-col items-center" dir="rtl">
      <Calendar
        showViewSwitcher
        aria-label="Arabic RTL calendar"
        defaultFocusedDate="2026-12-15"
        defaultValue="2026-12-15"
        locale="ar-SA"
      />
    </div>
  );
}
