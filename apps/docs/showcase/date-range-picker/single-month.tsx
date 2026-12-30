'use client';

import { DateRangePicker } from '@ideasui/react';

export function SingleMonth() {
  return (
    <div className="mx-auto w-full max-w-xs">
      <DateRangePicker
        defaultFocusedDate="2026-12-01"
        description="Compact single-month popover for tight sidebars."
        label="Delivery window"
        visibleMonths={1}
      />
    </div>
  );
}
