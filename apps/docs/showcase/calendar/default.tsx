'use client';

import type { CalendarDate } from '@ideasui/react';

import { useState } from 'react';
import { Calendar, Chip, formatDateValue, fromISODate } from '@ideasui/react';

const INITIAL_DATE = fromISODate('2026-12-15');

export function Default() {
  const [value, setValue] = useState<CalendarDate | null>(INITIAL_DATE);

  return (
    <div className="flex flex-col items-center gap-4">
      <Calendar allowDeselect value={value} onChange={setValue} />
      <div className="flex items-center gap-2 text-sm">
        <span className="text-content-muted">Selected:</span>
        <Chip color="primary" size="sm" variant="soft">
          {value ? formatDateValue(value, 'DD MMM YYYY') : 'None'}
        </Chip>
      </div>
    </div>
  );
}
