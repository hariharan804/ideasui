'use client';

import { CalendarHeart, Eraser, PlaneTakeoff } from 'lucide-react';
import { DatePicker } from '@ideasui/react';

export function Icons() {
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
      <div className="border-border-base bg-surface rounded-2xl border p-4 shadow-xs">
        <DatePicker
          defaultValue="2026-12-28"
          description="Default icon positioned at start."
          iconPosition="start"
          label="Icon at start"
        />
      </div>
      <div className="border-border-base bg-surface rounded-2xl border p-4 shadow-xs">
        <DatePicker
          defaultValue="2026-12-28"
          description="Custom Lucide icon at start."
          icon={<PlaneTakeoff aria-hidden="true" className="text-primary size-4" />}
          iconPosition="start"
          label="Custom icon (flight)"
        />
      </div>
      <div className="border-border-base bg-surface rounded-2xl border p-4 shadow-xs">
        <DatePicker
          clearIcon={<Eraser aria-hidden="true" className="size-3.5" />}
          defaultValue="2026-12-28"
          description="Custom calendar and clear button icons."
          icon={<CalendarHeart aria-hidden="true" className="text-danger size-4" />}
          label="Custom clear icon"
        />
      </div>
      <div className="border-border-base bg-surface rounded-2xl border p-4 shadow-xs">
        <DatePicker
          defaultValue="2026-12-28"
          description="Clear button hidden with isClearable={false}."
          isClearable={false}
          label="Hide clear icon"
        />
      </div>
    </div>
  );
}
