import type {
  CalendarDate,
  CalendarDayCell,
  DateConstraints,
  DateInput,
  FirstDayOfWeek,
} from '@ideasui/date-core';
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

/** Visual container surface variant for `Calendar`. */
export type CalendarVariant = 'bordered' | 'surface' | 'shadow' | 'flat';

/** Density preset scaling header, weekday row, and cells. */
export type CalendarSize = 'sm' | 'md' | 'lg';

/** Active calendar view mode. */
export type CalendarViewMode = 'month' | 'week' | 'year' | 'decade';

/** Lightweight event record attached to a date by ISO `YYYY-MM-DD` key. */
export interface CalendarEvent {
  readonly id: string;
  /** ISO date string (`YYYY-MM-DD`). */
  readonly date: string;
  readonly title: string;
  /** Optional semantic color key (`primary`, `success`, `warning`, `danger`, `info`). */
  readonly color?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
  /** Optional secondary label (e.g. `"10:30 AM"` or `"All day"`). */
  readonly meta?: string;
}

/** Context passed to custom `renderHeader`. */
export interface CalendarHeaderContext {
  readonly view: CalendarViewMode;
  readonly label: string;
  readonly focusedDate: CalendarDate;
  readonly onPrev: () => void;
  readonly onNext: () => void;
  readonly onToday: () => void;
  readonly onToggleView: () => void;
  readonly onViewChange: (view: CalendarViewMode) => void;
}

/** Slot class name overrides for `Calendar`. */
export interface CalendarClassNames {
  readonly base?: string;
  readonly header?: string;
  readonly title?: string;
  readonly navButton?: string;
  readonly weekdays?: string;
  readonly weekday?: string;
  readonly grid?: string;
  readonly weekNumber?: string;
  readonly cell?: string;
  readonly periodGrid?: string;
  readonly periodCell?: string;
  readonly eventBar?: string;
  readonly footer?: string;
  readonly todayButton?: string;
}

/** Additional HTML attributes forwarded to internal `Calendar` slots. */
export interface CalendarSlotProps {
  readonly base?: HTMLAttributes<HTMLDivElement>;
  readonly header?: HTMLAttributes<HTMLDivElement>;
  readonly title?: ButtonHTMLAttributes<HTMLButtonElement>;
  readonly navButton?: ButtonHTMLAttributes<HTMLButtonElement>;
  readonly grid?: HTMLAttributes<HTMLDivElement>;
  readonly eventBar?: HTMLAttributes<HTMLDivElement>;
  readonly footer?: HTMLAttributes<HTMLDivElement>;
}

/** Props for the standalone inline `Calendar` component. */
export interface CalendarProps extends DateConstraints {
  /** Controlled selected date (`CalendarDate`, `DateValue`, JS `Date`, or ISO `YYYY-MM-DD`). */
  readonly value?: DateInput | null;
  /** Uncontrolled initial selected date. */
  readonly defaultValue?: DateInput | null;
  /** Fired whenever the selected date changes (or clears to `null` when `allowDeselect` is true). */
  readonly onChange?: (value: CalendarDate | null) => void;
  /** Controlled visible focus date (determines current month / week / year). */
  readonly focusedDate?: DateInput;
  /** Uncontrolled initial visible focus date. */
  readonly defaultFocusedDate?: DateInput;
  /** Fired when navigating months, weeks, years, or decades. */
  readonly onFocusChange?: (date: CalendarDate) => void;
  /** Controlled view mode (`month`, `week`, `year`, `decade`). */
  readonly view?: CalendarViewMode;
  /** Uncontrolled initial view mode. @default 'month' */
  readonly defaultView?: CalendarViewMode;
  /** Fired when the active view mode changes. */
  readonly onViewChange?: (view: CalendarViewMode) => void;
  /** Shows a compact `Month / Week` view switcher in the header. @default false */
  readonly showViewSwitcher?: boolean;
  /** Clicking the already-selected date clears it to `null`. @default false */
  readonly allowDeselect?: boolean;
  /** Visual container surface variant. @default 'bordered' */
  readonly variant?: CalendarVariant;
  /** Density size preset. @default 'md' */
  readonly size?: CalendarSize;
  /** Stretches the calendar to fill its parent container width. @default false */
  readonly fullWidth?: boolean;
  /** BCP-47 locale for localized month titles, weekdays, and weekend rules. @default 'en-US' */
  readonly locale?: string;
  /** Overrides locale default start day of week (`'sun'`–`'sat'`). */
  readonly firstDayOfWeek?: FirstDayOfWeek;
  /** Always render 6 week rows (42 cells) in month view to prevent height jumps. @default true */
  readonly fixedWeeks?: boolean;
  /** Renders leading/trailing days from adjacent months. @default true */
  readonly showOutsideDays?: boolean;
  /** Displays an ISO week-number column beside each week row. @default false */
  readonly showWeekNumbers?: boolean;
  /** Shows a quick "Today" action button in the footer. @default true */
  readonly showTodayButton?: boolean;
  /** Optional list of events indexed by ISO `YYYY-MM-DD` date. */
  readonly events?: readonly CalendarEvent[];
  /** Custom day cell renderer (receives cell state and matching day events). */
  readonly renderDay?: (
    cell: CalendarDayCell,
    state: { readonly isSelected: boolean; readonly events: readonly CalendarEvent[] },
  ) => ReactNode;
  /** Custom header toolbar renderer. */
  readonly renderHeader?: (context: CalendarHeaderContext) => ReactNode;
  /** Custom inline event details renderer (shown in a fixed-height bar to prevent CLS/flicker). */
  readonly getDayDetails?: (cell: CalendarDayCell, events: readonly CalendarEvent[]) => ReactNode;
  /** Fired when an event pill inside the default event details bar is clicked. */
  readonly onEventClick?: (event: CalendarEvent) => void;
  /** Disables all interaction. @default false */
  readonly isDisabled?: boolean;
  /** Keeps calendar visible and navigable without changing selection. @default false */
  readonly isReadOnly?: boolean;
  /** Accessible label describing the calendar instance. @default 'Calendar' */
  readonly 'aria-label'?: string;
  /** Slot class name overrides. */
  readonly classNames?: CalendarClassNames;
  /** Additional props forwarded to internal slots. */
  readonly slotProps?: CalendarSlotProps;
  /** Custom root class name. */
  readonly className?: string;
}
