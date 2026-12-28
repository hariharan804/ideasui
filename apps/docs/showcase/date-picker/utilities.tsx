'use client';

import { useState } from 'react';
import {
  Chip,
  DatePicker,
  Divider,
  TimePicker,
  formatDateValue,
  fromISODate,
  fromJSDate,
  parseDateValue,
  toISODate,
  toJSDate,
  toUTCISOString,
  type CalendarDate,
  type TimeValue,
} from '@ideasui/react';

function Row({ code, result }: Readonly<{ readonly code: string; readonly result: string }>) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <code className="text-content-secondary font-mono text-xs">{code}</code>
      <Chip color="neutral" size="sm" variant="soft">
        <span className="font-mono">{result}</span>
      </Chip>
    </div>
  );
}

const LOAD_EXAMPLES = [
  {
    code: 'fromISODate("2026-11-07")',
    result: fromISODate('2026-11-07')?.toString() ?? 'null',
  },
  {
    code: 'parseDateValue("07-11-2026", "DD-MM-YYYY")',
    result: parseDateValue('07-11-2026', 'DD-MM-YYYY')?.toString() ?? 'null',
  },
  {
    code: 'fromJSDate(new Date("2026-11-07T15:48:00Z"))',
    result: fromJSDate(new Date('2026-11-07T15:48:00Z'))?.toString() ?? 'null',
  },
] as const;

export function Utilities() {
  const [date, setDate] = useState<CalendarDate | null>(() => fromISODate('2026-11-07'));
  const [time, setTime] = useState<TimeValue | null>({ hour: 15, minute: 48, second: 0 });
  const jsDate = toJSDate(date);

  return (
    <div className="border-border-base bg-surface flex w-full max-w-xl flex-col gap-4 rounded-2xl border p-5 shadow-xs">
      <div className="grid gap-3 sm:grid-cols-2">
        <DatePicker label="Date" value={date} onChange={setDate} />
        <TimePicker label="Time (optional)" value={time} onChange={setTime} />
      </div>

      <Divider />

      <div className="flex flex-col gap-2">
        <p className="text-content-primary text-xs font-semibold">
          Load: Database / API → Picker value
        </p>
        {LOAD_EXAMPLES.map((example) => (
          <Row key={example.code} code={example.code} result={example.result} />
        ))}
      </div>

      <Divider />

      <div className="flex flex-col gap-2">
        <p className="text-content-primary text-xs font-semibold">
          Save: Picker value → Database / State
        </p>
        <Row code="toISODate(date)" result={toISODate(date) ?? 'null'} />
        <Row
          code='formatDateValue(date, "DD-MM-YYYY")'
          result={formatDateValue(date, 'DD-MM-YYYY') || '""'}
        />
        <Row code="toUTCISOString(date, time)" result={toUTCISOString(date, time) ?? 'null'} />
        <Row code="toJSDate(date)" result={jsDate ? jsDate.toDateString() : 'null'} />
      </div>
    </div>
  );
}
