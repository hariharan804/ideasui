'use client';

import type { DatePreset, DateRange } from '@ideasui/react';

import { useState } from 'react';
import { DateRangePicker, fromISODate, getDefaultRangePresets, toISODate } from '@ideasui/react';

const Q4_START = fromISODate('2026-10-01');
const Q4_END = fromISODate('2026-12-31');
const YTD_START = fromISODate('2026-01-01');
const YTD_END = fromISODate('2026-12-28');

const ANALYTICS_PRESETS: readonly DatePreset<DateRange>[] = [
  ...getDefaultRangePresets(),
  ...(Q4_START && Q4_END
    ? [{ id: 'q4', label: 'Last quarter (Q4 2026)', value: { start: Q4_START, end: Q4_END } }]
    : []),
  ...(YTD_START && YTD_END
    ? [{ id: 'ytd', label: 'Year to date (YTD)', value: { start: YTD_START, end: YTD_END } }]
    : []),
];

export function Presets() {
  const [range, setRange] = useState<DateRange | null>(null);

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-2">
      <DateRangePicker
        description="Quick shortcuts for dashboards and billing exports."
        label="Reporting window"
        presets={ANALYTICS_PRESETS}
        value={range}
        onChange={setRange}
      />
      <p className="text-content-muted text-xs">
        Active filter: {range ? `${toISODate(range.start)} to ${toISODate(range.end)}` : 'All time'}
      </p>
    </div>
  );
}
