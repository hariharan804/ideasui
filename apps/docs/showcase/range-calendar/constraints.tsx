'use client';

import type { DateRange } from '@ideasui/react';

import { useState } from 'react';
import { Chip, formatDateValue, fromISODate, RangeCalendar } from '@ideasui/react';

const MIN_DATE = fromISODate('2026-12-03');
const MAX_DATE = fromISODate('2027-01-24');
const BLACKOUT_START = fromISODate('2026-12-23');
const BLACKOUT_END = fromISODate('2026-12-25');
const UNAVAILABLE_RANGES =
  BLACKOUT_START && BLACKOUT_END ? [{ start: BLACKOUT_START, end: BLACKOUT_END }] : undefined;

export function Constraints() {
  const [range, setRange] = useState<DateRange | null>(null);

  return (
    <div className="flex flex-col items-center gap-3">
      <RangeCalendar
        aria-label="Constrained stay range calendar"
        defaultFocusedDate="2026-12-01"
        maxSpanDays={10}
        maxValue={MAX_DATE}
        minSpanDays={3}
        minValue={MIN_DATE}
        unavailableRanges={UNAVAILABLE_RANGES}
        value={range}
        onChange={setRange}
      />
      <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
        <Chip size="sm" variant="soft">
          Min 3 days / Max 10 days
        </Chip>
        <Chip color="danger" size="sm" variant="soft">
          Dec 23–25 blackout
        </Chip>
      </div>
      <span className="text-content-muted text-xs">
        {range
          ? `Selected: ${formatDateValue(range.start, 'DD MMM YYYY')} – ${formatDateValue(range.end, 'DD MMM YYYY')}`
          : 'Pick a valid range (cannot cross blackout dates)'}
      </span>
    </div>
  );
}
