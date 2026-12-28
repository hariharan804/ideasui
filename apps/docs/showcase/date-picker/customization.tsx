'use client';

import { CalendarPlus } from 'lucide-react';
import { DatePicker } from '@ideasui/react';

export function Customization() {
  return (
    <div className="border-border-base bg-surface w-full max-w-sm rounded-2xl border p-5 shadow-xs">
      <DatePicker
        classNames={{
          triggerWrapper: 'border-primary/40 bg-primary-subtle/30 rounded-full',
          popover: 'border-primary/30 shadow-2xl',
          cell: 'rounded-full',
          headerTitle: 'text-primary',
        }}
        defaultValue="2026-12-20"
        description="Styled via classNames, slotProps, custom icon, and renderDay."
        icon={<CalendarPlus aria-hidden="true" className="text-primary size-4" />}
        iconPosition="start"
        label="Custom themed picker"
        renderDay={(cell, { isSelected }) => (
          <span className={cell.isWeekend && !isSelected ? 'text-danger font-semibold' : undefined}>
            {cell.day}
          </span>
        )}
        slotProps={{
          trigger: { 'data-testid': 'custom-date-trigger' } as Record<string, string>,
        }}
      />
    </div>
  );
}
