'use client';

import type {
  CalendarDate,
  CalendarEvent,
  ChipColor,
  DateRange,
  TimeClockValue,
} from '@ideasui/react';

import { useState } from 'react';
import {
  Alert,
  Avatar,
  Button,
  ButtonGroup,
  Calendar,
  Chip,
  DateRangePicker,
  fromISODate,
  InputField,
  ProgressBar,
  Switch,
  TimeClock,
  toISODate,
} from '@ideasui/react';
import { Calendar as CalendarIcon, Check, Clock, RotateCcw, Users } from 'lucide-react';

const TEAM_EVENTS: readonly CalendarEvent[] = [
  { id: 'e1', date: '2026-12-08', title: 'Sprint planning', color: 'primary', meta: '10:00 AM' },
  { id: 'e2', date: '2026-12-12', title: 'Design review', color: 'info', meta: '2:00 PM' },
  { id: 'e3', date: '2026-12-18', title: 'Release cut', color: 'success', meta: '3:30 PM' },
  { id: 'e4', date: '2026-12-24', title: 'Security audit', color: 'warning', meta: 'All day' },
];

const EVENT_CHIP_COLOR: Readonly<Record<NonNullable<CalendarEvent['color']>, ChipColor>> = {
  primary: 'primary',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
  info: 'primary',
};

const DEFAULT_DATE = fromISODate('2026-12-12');
const DEFAULT_TIME: TimeClockValue = { hour: 14, minute: 30 };

const DEFAULT_RANGE_START = fromISODate('2026-12-10');
const DEFAULT_RANGE_END = fromISODate('2026-12-18');
const DEFAULT_RANGE: DateRange | null =
  DEFAULT_RANGE_START && DEFAULT_RANGE_END
    ? { start: DEFAULT_RANGE_START, end: DEFAULT_RANGE_END }
    : null;

function formatClockLabel(value: TimeClockValue): string {
  const period = value.hour >= 12 ? 'PM' : 'AM';
  const hour12 = value.hour % 12 === 0 ? 12 : value.hour % 12;
  const hh = String(hour12).padStart(2, '0');
  const mm = String(value.minute).padStart(2, '0');

  return `${hh}:${mm} ${period}`;
}

export function ScheduleWorkbenchTab() {
  const [date, setDate] = useState<CalendarDate | null>(DEFAULT_DATE);
  const [time, setTime] = useState<TimeClockValue>(DEFAULT_TIME);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(TEAM_EVENTS[1] ?? null);
  const [sendInvite, setSendInvite] = useState(true);
  const [saved, setSaved] = useState(false);

  const chipColor: ChipColor = selectedEvent?.color
    ? EVENT_CHIP_COLOR[selectedEvent.color]
    : 'neutral';
  const dateLabel = date ? toISODate(date) : 'No date selected';
  const timeLabel = formatClockLabel(time);
  let activeEventLabel = 'Click a marked date';

  if (selectedEvent) {
    activeEventLabel = selectedEvent.meta
      ? `${selectedEvent.title} · ${selectedEvent.meta}`
      : selectedEvent.title;
  }

  function handleSave() {
    setSaved(true);
    globalThis.setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="grid grid-cols-12 items-stretch gap-4 max-xl:grid-cols-2 max-md:grid-cols-1">
      {/* Column 1: Calendar (flat variant kills nested double border) */}
      <div className="bg-background ring-border-base/70 col-span-5 flex flex-col items-center justify-between gap-3 rounded-xl p-4 shadow-xs ring-1 max-xl:col-span-1 max-sm:overflow-x-auto max-sm:p-3">
        <Calendar
          aria-label="Release schedule preview"
          defaultFocusedDate="2026-12-12"
          events={TEAM_EVENTS}
          value={date}
          variant="flat"
          onChange={(next) => {
            setDate(next);
            setSaved(false);
          }}
          onEventClick={setSelectedEvent}
        />

        <div className="border-border-subtle/80 flex w-full flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs">
          <span className="text-content-tertiary">Active event</span>
          <Chip color={chipColor} size="sm" variant="soft">
            {activeEventLabel}
          </Chip>
        </div>
      </div>

      {/* Column 2: Analog TimeClock */}
      <div className="bg-background ring-border-base/70 col-span-4 flex flex-col items-center justify-center rounded-xl p-4 shadow-xs ring-1 max-xl:col-span-1 max-sm:p-3">
        <TimeClock
          aria-label="Meeting start time preview"
          size="sm"
          value={time}
          variant="flat"
          onChange={(next) => {
            setTime(next);
            setSaved(false);
          }}
        />
      </div>

      {/* Column 3: Booking Summary Panel */}
      <div className="bg-background ring-border-base/70 col-span-3 flex flex-col justify-between gap-5 rounded-xl p-5 shadow-xs ring-1 max-xl:col-span-2 max-md:col-span-1">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-primary font-mono text-[11px] font-semibold tracking-wide uppercase">
              Session summary
            </span>
            <h3 className="text-content-primary text-base font-semibold tracking-tight">
              Design system review
            </h3>
            <p className="text-content-secondary text-xs leading-relaxed">
              30 min sync with platform and frontend reviewers.
            </p>
          </div>

          <div className="bg-surface-subtle/75 flex flex-col gap-2.5 rounded-xl p-3.5 text-xs">
            <div className="flex items-center gap-2.5">
              <CalendarIcon className="text-primary size-4 shrink-0" />
              <span className="text-content-primary font-mono font-medium tabular-nums">
                {dateLabel}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="text-primary size-4 shrink-0" />
              <span className="text-content-primary font-mono font-medium tabular-nums">
                {timeLabel}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Users className="text-content-tertiary size-4 shrink-0" />
              <div className="flex -space-x-1.5">
                <Avatar
                  className="ring-surface-subtle ring-2"
                  color="primary"
                  name="Ananya Rao"
                  size="xs"
                />
                <Avatar
                  className="ring-surface-subtle ring-2"
                  color="success"
                  name="Marcus Lee"
                  size="xs"
                />
                <Avatar
                  className="ring-surface-subtle ring-2"
                  color="warning"
                  name="Priya Nair"
                  size="xs"
                />
              </div>
            </div>
          </div>

          <Switch isSelected={sendInvite} size="sm" onChange={setSendInvite}>
            Send calendar invite
          </Switch>
        </div>

        <Button
          fullWidth
          color={saved ? 'success' : 'primary'}
          size="sm"
          startIcon={saved ? <Check className="size-3.5" /> : undefined}
          variant={saved ? 'soft' : 'solid'}
          onPress={handleSave}
        >
          {saved ? 'Slot held' : 'Hold slot'}
        </Button>
      </div>
    </div>
  );
}

export function FormRangeWorkbenchTab() {
  const [range, setRange] = useState<DateRange | null>(DEFAULT_RANGE);
  const [workspaceName, setWorkspaceName] = useState('Design Systems');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [requireApproval, setRequireApproval] = useState(false);

  return (
    <div className="grid grid-cols-12 items-stretch gap-4 max-md:grid-cols-1">
      <div className="bg-background ring-border-base/70 col-span-7 flex flex-col justify-center gap-5 rounded-xl p-6 shadow-xs ring-1 max-md:col-span-1 max-sm:p-4">
        <InputField
          description="Appears in shared billing exports and audit logs."
          label="Workspace name"
          placeholder="e.g. Core Product"
          value={workspaceName}
          onChange={(event) => setWorkspaceName(event.target.value)}
        />

        <DateRangePicker
          showPresets
          description="Click to pick dates or choose a preset window."
          label="Reporting period"
          value={range}
          visibleMonths={1}
          onChange={setRange}
        />
      </div>

      <div className="bg-background ring-border-base/70 col-span-5 flex flex-col justify-between gap-5 rounded-xl p-6 shadow-xs ring-1 max-md:col-span-1 max-sm:p-4">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-content-primary text-sm font-semibold">
              Notification defaults
            </span>
            <span className="text-content-tertiary text-xs">
              Real Switch and ButtonGroup primitives wired to local state.
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <Switch isSelected={emailAlerts} size="sm" onChange={setEmailAlerts}>
              Send weekly summary emails
            </Switch>
            <Switch isSelected={requireApproval} size="sm" onChange={setRequireApproval}>
              Require reviewer sign-off
            </Switch>
          </div>
        </div>

        <div className="bg-surface-subtle/75 flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-3">
          <span className="text-content-secondary font-mono text-xs tabular-nums">
            {range ? `${toISODate(range.start)} → ${toISODate(range.end)}` : 'No range'}
          </span>
          <ButtonGroup>
            <Button
              size="sm"
              variant="outline"
              onPress={() => {
                setRange(DEFAULT_RANGE);
                setWorkspaceName('Design Systems');
              }}
            >
              Reset
            </Button>
            <Button size="sm" variant="solid">
              Save
            </Button>
          </ButtonGroup>
        </div>
      </div>
    </div>
  );
}

const FILTER_CHIPS = ['Design', 'Frontend', 'Accessibility', 'Mobile'] as const;

export function StatusFeedbackWorkbenchTab() {
  const [progress, setProgress] = useState(64);
  const [selectedTags, setSelectedTags] = useState<string[]>(['Design', 'Accessibility']);

  return (
    <div className="grid grid-cols-12 items-stretch gap-4 max-md:grid-cols-1">
      <div className="bg-background ring-border-base/70 col-span-7 flex flex-col justify-between gap-5 rounded-xl p-6 shadow-xs ring-1 max-md:col-span-1 max-sm:p-4">
        <Alert
          description="Install @ideasui/calendar alone or import everything from @ideasui/react."
          status="info"
          title="Modular by default"
          variant="soft"
        />

        <div className="bg-surface-subtle/75 flex flex-col gap-3 rounded-xl p-4">
          <ProgressBar
            showValueLabel
            color="primary"
            label="Design audit progress"
            value={progress}
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-content-tertiary text-xs">
              Adjust live React Aria progress value
            </span>
            <div className="flex items-center gap-1.5">
              <Button
                aria-label="Reset progress"
                size="sm"
                variant="ghost"
                onPress={() => setProgress(64)}
              >
                <RotateCcw className="size-3.5" />
              </Button>
              <Button
                size="sm"
                variant="outline"
                onPress={() => setProgress((prev) => Math.max(0, prev - 12))}
              >
                −12%
              </Button>
              <Button
                size="sm"
                variant="soft"
                onPress={() => setProgress((prev) => Math.min(100, prev + 12))}
              >
                +12%
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-background ring-border-base/70 col-span-5 flex flex-col justify-between gap-5 rounded-xl p-6 shadow-xs ring-1 max-md:col-span-1 max-sm:p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-content-primary text-sm font-semibold">Reviewers</span>
          <div className="flex -space-x-2">
            <Avatar
              className="ring-background ring-2"
              color="primary"
              name="Ananya Rao"
              size="sm"
            />
            <Avatar
              className="ring-background ring-2"
              color="success"
              name="Marcus Lee"
              size="sm"
            />
            <Avatar
              className="ring-background ring-2"
              color="warning"
              name="Priya Nair"
              size="sm"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-content-tertiary text-xs">Scope filters</span>
          <Chip.Group
            label="Filter scope tags"
            size="sm"
            value={selectedTags}
            variant="soft"
            onChange={setSelectedTags}
          >
            {FILTER_CHIPS.map((tag) => (
              <Chip key={tag} color="primary" mode="selectable" value={tag}>
                {tag}
              </Chip>
            ))}
          </Chip.Group>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <Button size="sm" variant="solid">
            Solid
          </Button>
          <Button size="sm" variant="outline">
            Outline
          </Button>
          <Button size="sm" variant="soft">
            Soft
          </Button>
          <Button size="sm" variant="ghost">
            Ghost
          </Button>
        </div>
      </div>
    </div>
  );
}
