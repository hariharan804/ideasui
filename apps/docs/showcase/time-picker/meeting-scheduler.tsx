'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  Avatar,
  Button,
  Chip,
  DatePicker,
  Divider,
  InputField,
  TimePicker,
  formatTimeDisplay,
  fromISODate,
  type CalendarDate,
  type TimeValue,
} from '@ideasui/react';

export function MeetingScheduler() {
  const [title, setTitle] = useState('Q1 Architecture Sync');
  const [date, setDate] = useState<CalendarDate | null>(() => fromISODate('2026-12-29'));
  const [time, setTime] = useState<TimeValue | null>({ hour: 10, minute: 30, second: 0 });
  const [booked, setBooked] = useState(false);

  const canBook = Boolean(title.trim() && date && time);

  return (
    <div className="border-border-base bg-surface flex w-full max-w-lg flex-col gap-4 rounded-2xl border p-5 shadow-xs">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar name="Lavanya K" size="sm" />
          <div>
            <p className="text-content-primary text-sm font-semibold">Schedule a Meeting</p>
            <p className="text-content-muted text-xs">Combined DatePicker & TimePicker flow</p>
          </div>
        </div>
        {booked ? (
          <Chip color="success" size="sm" variant="soft">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 aria-hidden="true" className="size-3.5" />
              Booked
            </span>
          </Chip>
        ) : null}
      </div>

      <InputField
        label="Meeting title"
        placeholder="Weekly sync"
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          setBooked(false);
        }}
      />

      <div className="grid gap-3 sm:grid-cols-2">
        <DatePicker
          showPresets
          label="Date"
          value={date}
          onChange={(next) => {
            setDate(next);
            setBooked(false);
          }}
        />
        <TimePicker
          showPresets
          label="Time"
          maxTime="18:00"
          minTime="09:00"
          value={time}
          onChange={(next) => {
            setTime(next);
            setBooked(false);
          }}
        />
      </div>

      <Divider />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-content-secondary text-xs">
          {date && time ? (
            <span>
              <strong className="text-content-primary">{date.toString()}</strong> at{' '}
              <strong className="text-content-primary">{formatTimeDisplay(time, 12, false)}</strong>
            </span>
          ) : (
            <span>Choose both a date and time to continue.</span>
          )}
        </div>
        <Button isDisabled={!canBook} size="sm" type="button" onPress={() => setBooked(true)}>
          Confirm invite
        </Button>
      </div>
    </div>
  );
}
