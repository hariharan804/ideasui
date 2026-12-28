'use client';

import type { CalendarDate } from '@ideasui/react';

import { useState } from 'react';
import { Calendar, Chip, formatDateValue, fromISODate } from '@ideasui/react';

const MIN_DATE = fromISODate('2026-12-07');
const MAX_DATE = fromISODate('2026-12-28');
const BLOCKED_START = fromISODate('2026-12-23');
const BLOCKED_END = fromISODate('2026-12-25');
const UNAVAILABLE_RANGES =
  BLOCKED_START && BLOCKED_END ? [{ start: BLOCKED_START, end: BLOCKED_END }] : undefined;

const isWeekendDate = (date: CalendarDate): boolean => {
  const day = new Date(date.year, date.month - 1, date.day).getDay();

  return day === 0 || day === 6;
};

export function Constraints() {
  const [value, setValue] = useState<CalendarDate | null>(() => fromISODate('2026-12-15'));

  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar
        aria-label="Constrained booking calendar"
        defaultFocusedDate="2026-12-15"
        isDateUnavailable={isWeekendDate}
        maxValue={MAX_DATE}
        minValue={MIN_DATE}
        unavailableRanges={UNAVAILABLE_RANGES}
        value={value}
        onChange={setValue}
      />
      <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
        <Chip size="sm" variant="soft">
          Dec 7 – Dec 28
        </Chip>
        <Chip color="warning" size="sm" variant="soft">
          Weekends blocked
        </Chip>
        <Chip color="danger" size="sm" variant="soft">
          Dec 23–25 holiday
        </Chip>
      </div>
      <span className="text-content-muted text-xs">
        Selected: {value ? formatDateValue(value, 'DD MMM YYYY') : 'None'}
      </span>
    </div>
  );
}
