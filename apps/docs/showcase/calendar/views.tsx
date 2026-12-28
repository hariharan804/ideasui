'use client';

import type { CalendarViewMode } from '@ideasui/react';

import { useState } from 'react';
import { Calendar, Chip } from '@ideasui/react';

export function Views() {
  const [view, setView] = useState<CalendarViewMode>('month');

  return (
    <div className="flex flex-col items-center gap-4">
      <Calendar
        showViewSwitcher
        aria-label="Multi-view calendar"
        defaultFocusedDate="2026-12-15"
        defaultValue="2026-12-15"
        view={view}
        onViewChange={setView}
      />
      <div className="flex items-center gap-2 text-sm">
        <span className="text-content-muted">Active view:</span>
        <Chip color="primary" size="sm" variant="soft">
          {view}
        </Chip>
      </div>
    </div>
  );
}
