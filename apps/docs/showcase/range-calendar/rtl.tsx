'use client';

import { fromISODate, RangeCalendar } from '@ideasui/react';

const START_DATE = fromISODate('2026-12-10');
const END_DATE = fromISODate('2026-12-18');
const INITIAL_RANGE = START_DATE && END_DATE ? { start: START_DATE, end: END_DATE } : null;

export function Rtl() {
  return (
    <div className="flex flex-col items-center" dir="rtl">
      <RangeCalendar
        aria-label="Arabic RTL range calendar"
        defaultFocusedDate="2026-12-01"
        defaultValue={INITIAL_RANGE}
        locale="ar-SA"
        visibleMonths={2}
      />
    </div>
  );
}
