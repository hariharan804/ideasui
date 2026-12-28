import type { TimeInput, TimeValue } from '@ideasui/date-core';
import type { ButtonHTMLAttributes, HTMLAttributes } from 'react';

/** Structured 24-hour time value (`hour`: 0–23, `minute`: 0–59). */
export type TimeClockValue = TimeValue;

/** Accepted time input (`TimeClockValue` or `'HH:mm'` / `'HH:mm:ss'` string). */
export type TimeClockInput = TimeInput;

/** Active analog dial ring view. */
export type TimeClockView = 'hour' | 'minute';

/** Visual container surface variant for `TimeClock`. */
export type TimeClockVariant = 'bordered' | 'surface' | 'shadow' | 'flat';

/** Dial diameter preset (`sm`: 200px, `md`: 240px, `lg`: 288px). */
export type TimeClockSize = 'sm' | 'md' | 'lg';

/** Slot class name overrides for `TimeClock`. */
export interface TimeClockClassNames {
  readonly base?: string;
  readonly header?: string;
  readonly segments?: string;
  readonly segment?: string;
  readonly colon?: string;
  readonly periodGroup?: string;
  readonly periodButton?: string;
  readonly dial?: string;
  readonly hand?: string;
  readonly number?: string;
  readonly footer?: string;
  readonly nowButton?: string;
  readonly viewLabel?: string;
}

/** Additional HTML attributes forwarded to internal `TimeClock` slots. */
export interface TimeClockSlotProps {
  readonly base?: HTMLAttributes<HTMLDivElement>;
  readonly header?: HTMLAttributes<HTMLDivElement>;
  readonly dial?: HTMLAttributes<HTMLDivElement>;
  readonly footer?: HTMLAttributes<HTMLDivElement>;
  readonly nowButton?: ButtonHTMLAttributes<HTMLButtonElement>;
}

/** Props for `@ideasui/time-clock`. */
export interface TimeClockProps {
  /** Controlled time value (`TimeClockValue` or `'HH:mm'`). */
  readonly value?: TimeClockInput | null;
  /** Uncontrolled initial time value. @default '09:00' */
  readonly defaultValue?: TimeClockInput | null;
  /** Fired whenever hour, minute, or AM/PM changes. */
  readonly onChange?: (value: TimeClockValue) => void;
  /** Fired when pointer drag/click completes on the minute dial (ideal for closing drawers). */
  readonly onComplete?: (value: TimeClockValue) => void;
  /** Controlled active dial view (`'hour'` or `'minute'`). */
  readonly view?: TimeClockView;
  /** Uncontrolled initial dial view. @default 'hour' */
  readonly defaultView?: TimeClockView;
  /** Fired when switching between hour and minute dials. */
  readonly onViewChange?: (view: TimeClockView) => void;
  /** Automatically switches from `'hour'` to `'minute'` after selecting an hour. @default true */
  readonly autoAdvance?: boolean;
  /** 12h single ring with AM/PM toggle, or 24h dual concentric ring (`00–11` inner, `12–23` outer). @default 12 */
  readonly hourCycle?: 12 | 24;
  /** Minute snap step (`1`, `5`, `10`, `15`, `30`). @default 5 */
  readonly minuteStep?: number;
  /** Inclusive minimum selectable time. */
  readonly minTime?: TimeClockInput;
  /** Inclusive maximum selectable time. */
  readonly maxTime?: TimeClockInput;
  /** Shows the digital `HH:MM` + AM/PM clickable header above the dial. @default true */
  readonly showHeader?: boolean;
  /** Shows a quick *Now* button below the dial. @default false */
  readonly showNowButton?: boolean;
  /** Visual container surface variant. @default 'bordered' */
  readonly variant?: TimeClockVariant;
  /** Size preset scaling dial diameter and header. @default 'md' */
  readonly size?: TimeClockSize;
  /** Disables all interaction. @default false */
  readonly isDisabled?: boolean;
  /** Keeps clock visible without modifying selection. @default false */
  readonly isReadOnly?: boolean;
  /** Accessible label for the clock picker. @default 'Time clock' */
  readonly 'aria-label'?: string;
  /** Slot class name overrides. */
  readonly classNames?: TimeClockClassNames;
  /** Additional HTML attributes forwarded to internal slots. */
  readonly slotProps?: TimeClockSlotProps;
  /** Custom root class name. */
  readonly className?: string;
}
