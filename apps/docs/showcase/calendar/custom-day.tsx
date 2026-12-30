'use client';

import type { CalendarDayCell, CalendarEvent } from '@ideasui/react';
import type { ReactNode } from 'react';

import { Calendar, Chip } from '@ideasui/react';

const PRICE_MAP: Readonly<Record<string, number>> = {
  '2026-12-10': 119,
  '2026-12-11': 129,
  '2026-12-12': 189,
  '2026-12-13': 179,
  '2026-12-14': 109,
  '2026-12-15': 99,
  '2026-12-16': 105,
};

const renderPriceDay = (
  cell: CalendarDayCell,
  state: { readonly isSelected: boolean; readonly events: readonly CalendarEvent[] },
): ReactNode => {
  const price = PRICE_MAP[cell.key];
  let priceClassName = 'text-content-muted text-[9px]';

  if (state.isSelected) {
    priceClassName = 'text-on-primary/85 text-[9px] font-medium';
  } else if (price !== undefined && price <= 110) {
    priceClassName = 'text-success text-[9px] font-semibold';
  }

  return (
    <span className="flex flex-col items-center leading-tight">
      <span className="text-xs font-semibold">{cell.day}</span>
      {price ? <span className={priceClassName}>${price}</span> : null}
    </span>
  );
};

const renderPriceDetails = (cell: CalendarDayCell): ReactNode => {
  const price = PRICE_MAP[cell.key];

  if (!price) {
    return null;
  }

  return (
    <div className="flex items-center justify-between gap-2 text-xs">
      <span className="text-content-primary font-semibold">{cell.key}</span>
      <Chip color={price <= 110 ? 'success' : 'neutral'} size="sm" variant="soft">
        ${price} / night
      </Chip>
    </div>
  );
};

export function CustomDay() {
  return (
    <div className="flex flex-col items-center">
      <Calendar
        aria-label="Nightly rate calendar"
        defaultFocusedDate="2026-12-15"
        defaultValue="2026-12-15"
        getDayDetails={renderPriceDetails}
        renderDay={renderPriceDay}
        size="lg"
      />
    </div>
  );
}
