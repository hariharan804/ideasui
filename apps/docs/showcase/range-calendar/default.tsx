'use client';

import type { DateRange } from '@ideasui/react';

import { useState } from 'react';
import { Chip, formatDateValue, fromISODate, RangeCalendar } from '@ideasui/react';

const START_DATE = fromISODate('2026-12-10');
const END_DATE = fromISODate('2026-12-18');
const INITIAL_RANGE: DateRange | null =
  START_DATE && END_DATE ? { start: START_DATE, end: END_DATE } : null;

export function Default() {
  const [range, setRange] = useState<DateRange | null>(INITIAL_RANGE);

  return (
    <div className="flex flex-col items-center gap-4">
      <RangeCalendar
        aria-label="Booking date range calendar"
        defaultFocusedDate="2026-12-01"
        value={range}
        onChange={setRange}
      />
      <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
        <span className="text-content-muted">Range:</span>
        <Chip color="primary" size="sm" variant="soft">
          {range
            ? `${formatDateValue(range.start, 'DD MMM YYYY')} → ${formatDateValue(range.end, 'DD MMM YYYY')}`
            : 'None'}
        </Chip>
      </div>
    </div>
  );
}
