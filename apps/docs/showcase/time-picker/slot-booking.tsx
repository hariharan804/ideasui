'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  Button,
  Chip,
  Divider,
  TimePicker,
  formatTimeDisplay,
  formatTimeISO,
  type TimeValue,
} from '@ideasui/react';

function getDurationLabel(start: TimeValue | null, end: TimeValue | null): string | null {
  if (!start || !end) {
    return null;
  }
  const startMins = start.hour * 60 + start.minute;
  const endMins = end.hour * 60 + end.minute;
  const diff = endMins - startMins;

  if (diff <= 0) {
    return null;
  }
  const hrs = Math.floor(diff / 60);
  const mins = diff % 60;

  if (hrs > 0 && mins > 0) {
    return `${hrs}h ${mins}m`;
  }

  return hrs > 0 ? `${hrs}h` : `${mins}m`;
}

export function SlotBooking() {
  const [start, setStart] = useState<TimeValue | null>({ hour: 10, minute: 0, second: 0 });
  const [end, setEnd] = useState<TimeValue | null>({ hour: 11, minute: 30, second: 0 });
  const [booked, setBooked] = useState(false);

  const duration = getDurationLabel(start, end);
  const isInvalidEnd = Boolean(
    start && end && end.hour * 60 + end.minute <= start.hour * 60 + start.minute,
  );

  return (
    <div className="border-border-base bg-surface flex w-full max-w-lg flex-col gap-4 rounded-2xl border p-5 shadow-xs">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-content-primary text-sm font-semibold">Conference Room Slot</p>
          <p className="text-content-muted text-xs">End time auto-bounds after start time</p>
        </div>
        {duration ? (
          <Chip color={booked ? 'success' : 'primary'} size="sm" variant="soft">
            {booked ? (
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 aria-hidden="true" className="size-3.5" />
                Booked ({duration})
              </span>
            ) : (
              duration
            )}
          </Chip>
        ) : null}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <TimePicker
          label="Start time"
          maxTime="17:30"
          minTime="09:00"
          minuteStep={15}
          value={start}
          onChange={(next) => {
            setStart(next);
            setBooked(false);
          }}
        />
        <TimePicker
          errorMessage="End time must be after start time."
          isInvalid={isInvalidEnd}
          label="End time"
          maxTime="18:00"
          minTime={start ? formatTimeISO(start) : '09:00'}
          minuteStep={15}
          value={end}
          onChange={(next) => {
            setEnd(next);
            setBooked(false);
          }}
        />
      </div>

      <Divider />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-content-secondary text-xs">
          {start && end && !isInvalidEnd ? (
            <>
              Slot:{' '}
              <strong className="text-content-primary">
                {formatTimeDisplay(start, 12, false)}
              </strong>{' '}
              –{' '}
              <strong className="text-content-primary">{formatTimeDisplay(end, 12, false)}</strong>
            </>
          ) : (
            'Pick a valid start and end time.'
          )}
        </span>
        <Button isDisabled={!duration} size="sm" type="button" onPress={() => setBooked(true)}>
          Reserve slot
        </Button>
      </div>
    </div>
  );
}
