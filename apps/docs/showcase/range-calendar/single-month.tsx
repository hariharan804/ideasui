'use client';

import { fromISODate, RangeCalendar } from '@ideasui/react';

const START_DATE = fromISODate('2026-12-12');
const END_DATE = fromISODate('2026-12-16');
const INITIAL_RANGE = START_DATE && END_DATE ? { start: START_DATE, end: END_DATE } : null;

export function SingleMonth() {
  return (
    <div className="flex flex-col items-center">
      <RangeCalendar
        aria-label="Single month range calendar"
        defaultFocusedDate="2026-12-01"
        defaultValue={INITIAL_RANGE}
        visibleMonths={1}
      />
    </div>
  );
}
