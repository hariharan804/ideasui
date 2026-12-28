'use client';

import { DateRangePicker, fromISODate } from '@ideasui/react';

const MIN_DATE = fromISODate('2026-12-03');
const MAX_DATE = fromISODate('2027-01-24');
const BLOCKED_START = fromISODate('2026-12-23');
const BLOCKED_END = fromISODate('2026-12-25');
const UNAVAILABLE_RANGES =
  BLOCKED_START && BLOCKED_END ? [{ start: BLOCKED_START, end: BLOCKED_END }] : undefined;

export function Constraints() {
  return (
    <div className="mx-auto w-full max-w-sm">
      <DateRangePicker
        defaultFocusedDate="2026-12-01"
        description="Min 3 days, max 10 days. Dec 23–25 blackout dates cannot be crossed."
        label="Hotel stay"
        maxSpanDays={10}
        maxValue={MAX_DATE}
        minSpanDays={3}
        minValue={MIN_DATE}
        unavailableRanges={UNAVAILABLE_RANGES}
      />
    </div>
  );
}
