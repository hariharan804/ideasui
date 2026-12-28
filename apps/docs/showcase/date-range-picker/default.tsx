'use client';

import type { DateRange } from '@ideasui/react';

import { useState } from 'react';
import { Chip, DateRangePicker, fromISODate, toISODate } from '@ideasui/react';

const START_DATE = fromISODate('2026-12-10');
const END_DATE = fromISODate('2026-12-18');
const INITIAL_RANGE: DateRange | null =
  START_DATE && END_DATE ? { start: START_DATE, end: END_DATE } : null;

export function Default() {
  const [range, setRange] = useState<DateRange | null>(INITIAL_RANGE);

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-3">
      <DateRangePicker
        defaultFocusedDate="2026-12-01"
        description="Choose check-in and check-out dates."
        label="Stay dates"
        value={range}
        onChange={setRange}
      />
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-content-muted">ISO:</span>
        <Chip color="primary" size="sm" variant="soft">
          {range ? `${toISODate(range.start)} → ${toISODate(range.end)}` : 'None'}
        </Chip>
      </div>
    </div>
  );
}
