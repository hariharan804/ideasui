'use client';

import type { CalendarDayCell, RangeCalendarDayState } from '@ideasui/react';
import type { ReactNode } from 'react';

import { fromISODate, RangeCalendar } from '@ideasui/react';

const START_DATE = fromISODate('2026-12-10');
const END_DATE = fromISODate('2026-12-14');
const INITIAL_RANGE = START_DATE && END_DATE ? { start: START_DATE, end: END_DATE } : null;

const getNightlyPrice = (cell: CalendarDayCell): number => {
  const base = cell.isWeekend ? 169 : 119;

  return base + ((cell.day * 7) % 30);
};

const renderPriceDay = (cell: CalendarDayCell, state: RangeCalendarDayState): ReactNode => {
  const price = getNightlyPrice(cell);
  let priceClass = 'text-content-muted text-[9px] font-medium';

  if (state.isSelected) {
    priceClass = 'text-on-primary/85 text-[9px] font-medium';
  } else if (state.isInRange || state.isPreview) {
    priceClass = 'text-primary/90 text-[9px] font-medium';
  } else if (price <= 125) {
    priceClass = 'text-success text-[9px] font-semibold';
  }

  return (
    <span className="flex flex-col items-center leading-tight">
      <span className="text-xs font-semibold">{cell.day}</span>
      <span className={priceClass}>${price}</span>
    </span>
  );
};

export function CustomDay() {
  return (
    <div className="flex flex-col items-center">
      <RangeCalendar
        aria-label="Hotel pricing range calendar"
        defaultFocusedDate="2026-12-01"
        defaultValue={INITIAL_RANGE}
        renderDay={renderPriceDay}
        size="lg"
        visibleMonths={2}
      />
    </div>
  );
}
