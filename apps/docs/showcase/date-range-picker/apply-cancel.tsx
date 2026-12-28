'use client';

import type { DateRange } from '@ideasui/react';

import { useState } from 'react';
import { Chip, DateRangePicker, fromISODate, toISODate } from '@ideasui/react';

const START_DATE = fromISODate('2026-12-01');
const END_DATE = fromISODate('2026-12-15');
const INITIAL_RANGE: DateRange | null =
  START_DATE && END_DATE ? { start: START_DATE, end: END_DATE } : null;

export function ApplyCancel() {
  const [committed, setCommitted] = useState<DateRange | null>(INITIAL_RANGE);

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-3">
      <DateRangePicker
        showApplyButton
        showPresets
        applyLabel="Apply filter"
        defaultFocusedDate="2026-12-01"
        description="Selection only commits when clicking Apply."
        label="Dashboard period"
        value={committed}
        onChange={setCommitted}
      />
      <div className="flex items-center gap-2 text-xs">
        <span className="text-content-muted">Committed query:</span>
        <Chip color="success" size="sm" variant="soft">
          {committed ? `${toISODate(committed.start)} → ${toISODate(committed.end)}` : 'None'}
        </Chip>
      </div>
    </div>
  );
}
