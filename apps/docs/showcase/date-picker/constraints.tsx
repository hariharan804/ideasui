'use client';

import { useState } from 'react';
import { CalendarOff } from 'lucide-react';
import { Chip, DatePicker, fromISODate, type CalendarDate } from '@ideasui/react';

const MIN_DATE = fromISODate('2026-12-03');
const MAX_DATE = fromISODate('2026-12-30');
const HOLIDAY_START = fromISODate('2026-12-24');
const HOLIDAY_END = fromISODate('2026-12-26');
const UNAVAILABLE_RANGES =
  HOLIDAY_START && HOLIDAY_END ? [{ start: HOLIDAY_START, end: HOLIDAY_END }] : [];

export function Constraints() {
  const [date, setDate] = useState<CalendarDate | null>(() => fromISODate('2026-12-15'));

  return (
    <div className="border-border-base bg-surface w-full max-w-sm rounded-2xl border p-5 shadow-xs">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="bg-warning-subtle text-warning flex size-9 items-center justify-center rounded-xl">
            <CalendarOff aria-hidden="true" className="size-4.5" />
          </div>
          <div>
            <p className="text-content-primary text-sm font-semibold">Appointment Booking</p>
            <p className="text-content-muted text-xs">Business days only</p>
          </div>
        </div>
        <Chip color="warning" size="sm" variant="soft">
          Restricted
        </Chip>
      </div>

      <DatePicker
        description="Weekdays between Dec 3 and Dec 30. Dec 24–26 blocked."
        isDateUnavailable={(candidate) => {
          const day = candidate.toDate('UTC').getUTCDay();

          return day === 0 || day === 6;
        }}
        label="Available date"
        maxValue={MAX_DATE}
        minValue={MIN_DATE}
        unavailableRanges={UNAVAILABLE_RANGES}
        value={date}
        onChange={setDate}
      />

      <div className="border-border-base mt-4 flex flex-wrap gap-2 border-t pt-3">
        <Chip color="neutral" size="sm" variant="outline">
          No weekends
        </Chip>
        <Chip color="danger" size="sm" variant="soft">
          Holiday Dec 24–26
        </Chip>
      </div>
    </div>
  );
}
