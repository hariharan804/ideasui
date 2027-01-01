import type {
  TimeClockClassNames,
  TimeClockSlotProps,
  TimeClockValue,
  TimeClockView,
} from './time-clock.types';
import type { TimeClockReturnType } from '@ideasui/theme/recipes';
import type { ReactElement } from 'react';

import { cn } from '@ideasui/utils';

import { padTwo } from './time-clock-geometry';

export function TimeClockHeader({
  value,
  view,
  hourCycle,
  isDisabled,
  isReadOnly,
  styles,
  classNames,
  slotProps,
  onViewChange,
  onPeriodChange,
}: Readonly<{
  readonly value: TimeClockValue;
  readonly view: TimeClockView;
  readonly hourCycle: 12 | 24;
  readonly isDisabled: boolean;
  readonly isReadOnly: boolean;
  readonly styles: TimeClockReturnType;
  readonly classNames?: TimeClockClassNames;
  readonly slotProps?: TimeClockSlotProps;
  readonly onViewChange: (next: TimeClockView) => void;
  readonly onPeriodChange: (period: 'AM' | 'PM') => void;
}>): ReactElement {
  const period: 'AM' | 'PM' = value.hour >= 12 ? 'PM' : 'AM';
  const hour12 = value.hour % 12 === 0 ? 12 : value.hour % 12;
  const displayHour = hourCycle === 24 ? padTwo(value.hour) : padTwo(hour12);

  return (
    <div
      data-slot="time-clock-header"
      {...slotProps?.header}
      className={cn(styles.header(), classNames?.header, slotProps?.header?.className)}
    >
      <div className={cn(styles.segments(), classNames?.segments)} dir="ltr">
        <button
          aria-label="Select hour"
          aria-pressed={view === 'hour'}
          className={cn(styles.segment(), classNames?.segment)}
          data-active={view === 'hour' || undefined}
          data-slot="time-clock-segment"
          disabled={isDisabled}
          type="button"
          onClick={() => onViewChange('hour')}
        >
          {displayHour}
        </button>
        <span aria-hidden="true" className={cn(styles.colon(), classNames?.colon)}>
          :
        </span>
        <button
          aria-label="Select minute"
          aria-pressed={view === 'minute'}
          className={cn(styles.segment(), classNames?.segment)}
          data-active={view === 'minute' || undefined}
          data-slot="time-clock-segment"
          disabled={isDisabled}
          type="button"
          onClick={() => onViewChange('minute')}
        >
          {padTwo(value.minute)}
        </button>
      </div>

      {hourCycle === 12 ? (
        <div
          className={cn(styles.periodGroup(), classNames?.periodGroup)}
          data-slot="time-clock-period"
        >
          <span
            aria-hidden="true"
            className={cn(
              'bg-primary-subtle pointer-events-none absolute inset-x-0.5 top-0.5 z-0 h-[calc(50%-2px)] rounded-[9px] transition-[translate] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
              period === 'PM' ? 'translate-y-full' : 'translate-y-0',
            )}
          />
          {(['AM', 'PM'] as const).map((item) => (
            <button
              key={item}
              aria-pressed={period === item}
              className={cn(styles.periodButton(), classNames?.periodButton)}
              data-active={period === item || undefined}
              disabled={isDisabled || isReadOnly}
              type="button"
              onClick={() => onPeriodChange(period === 'AM' ? 'PM' : 'AM')}
            >
              {item}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
