import type {
  TimeClockClassNames,
  TimeClockProps,
  TimeClockSlotProps,
  TimeClockValue,
  TimeClockView,
} from './time-clock.types';
import type { TimeClockReturnType } from '@ideasui/theme/recipes';
import type { ReactElement } from 'react';

import { forwardRef, memo, useCallback, useMemo, useState } from 'react';
import { timeClock as timeClockRecipeFn } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { TimeClockDial } from './time-clock-dial';
import { isClockTimeDisabled, parseClockTime, to24Hour } from './time-clock-geometry';
import { TimeClockHeader } from './time-clock-header';

const DEFAULT_TIME: TimeClockValue = { hour: 9, minute: 0, second: 0 };

interface ClockController {
  readonly value: TimeClockValue;
  readonly view: TimeClockView;
  readonly minTime: TimeClockValue | null;
  readonly maxTime: TimeClockValue | null;
  readonly setView: (next: TimeClockView) => void;
  readonly handleSelectHour: (hour24: number) => void;
  readonly handleSelectMinute: (minute: number) => void;
  readonly handlePeriodChange: (period: 'AM' | 'PM') => void;
  readonly handlePointerComplete: () => void;
  readonly handleNow: () => void;
}

function useTimeClockController(props: Readonly<TimeClockProps>): ClockController {
  const {
    value: controlledValue,
    defaultValue = DEFAULT_TIME,
    onChange,
    onComplete,
    view: controlledView,
    defaultView = 'hour',
    onViewChange,
    autoAdvance = true,
    minTime: rawMinTime,
    maxTime: rawMaxTime,
    isDisabled = false,
    isReadOnly = false,
  } = props;

  const parsedDefault = useMemo(() => parseClockTime(defaultValue) ?? DEFAULT_TIME, [defaultValue]);
  const parsedControlled = useMemo(
    () =>
      controlledValue === undefined ? undefined : (parseClockTime(controlledValue) ?? DEFAULT_TIME),
    [controlledValue],
  );
  const minTime = useMemo(() => parseClockTime(rawMinTime), [rawMinTime]);
  const maxTime = useMemo(() => parseClockTime(rawMaxTime), [rawMaxTime]);

  const [internalValue, setInternalValue] = useState<TimeClockValue>(parsedDefault);
  const [internalView, setInternalView] = useState<TimeClockView>(defaultView);

  const value = parsedControlled ?? internalValue;
  const view = controlledView ?? internalView;

  const setView = useCallback(
    (next: TimeClockView) => {
      if (controlledView === undefined) {
        setInternalView(next);
      }
      onViewChange?.(next);
    },
    [controlledView, onViewChange],
  );
  const commit = useCallback(
    (next: TimeClockValue): boolean => {
      if (isDisabled || isReadOnly || isClockTimeDisabled(next, minTime, maxTime)) {
        return false;
      }
      if (parsedControlled === undefined) {
        setInternalValue(next);
      }
      onChange?.(next);

      return true;
    },
    [isDisabled, isReadOnly, minTime, maxTime, parsedControlled, onChange],
  );

  const handleSelectHour = useCallback(
    (hour24: number) => {
      let nextMinute = value.minute;

      if (hour24 === minTime?.hour && nextMinute < minTime.minute) {
        nextMinute = minTime.minute;
      }
      if (hour24 === maxTime?.hour && nextMinute > maxTime.minute) {
        nextMinute = maxTime.minute;
      }
      commit({ hour: hour24, minute: nextMinute, second: 0 });
    },
    [commit, value.minute, minTime, maxTime],
  );
  const handleSelectMinute = useCallback(
    (minute: number) => {
      commit({ hour: value.hour, minute, second: 0 });
    },
    [commit, value.hour],
  );
  const handlePeriodChange = useCallback(
    (period: 'AM' | 'PM') => {
      const hour12 = value.hour % 12 === 0 ? 12 : value.hour % 12;

      commit({ hour: to24Hour(hour12, period), minute: value.minute, second: 0 });
    },
    [commit, value.hour, value.minute],
  );
  const handlePointerComplete = useCallback(() => {
    if (view === 'hour' && autoAdvance) {
      setView('minute');

      return;
    }
    if (view === 'minute') {
      onComplete?.(value);
    }
  }, [view, autoAdvance, setView, onComplete, value]);
  const handleNow = useCallback(() => {
    const now = new Date();
    const next = { hour: now.getHours(), minute: now.getMinutes(), second: 0 };

    if (commit(next)) {
      onComplete?.(next);
    }
  }, [commit, onComplete]);

  return {
    value,
    view,
    minTime,
    maxTime,
    setView,
    handleSelectHour,
    handleSelectMinute,
    handlePeriodChange,
    handlePointerComplete,
    handleNow,
  };
}

function TimeClockFooter({
  view,
  styles,
  classNames,
  slotProps,
  onNow,
}: Readonly<{
  readonly view: TimeClockView;
  readonly styles: TimeClockReturnType;
  readonly classNames?: TimeClockClassNames;
  readonly slotProps?: TimeClockSlotProps;
  readonly onNow: () => void;
}>): ReactElement {
  return (
    <div
      data-slot="time-clock-footer"
      {...slotProps?.footer}
      className={cn(styles.footer(), classNames?.footer, slotProps?.footer?.className)}
    >
      <span className={cn(styles.viewLabel(), classNames?.viewLabel)}>
        {view === 'hour' ? 'Hour' : 'Minute'}
      </span>
      <button
        type="button"
        {...slotProps?.nowButton}
        className={cn(styles.nowButton(), classNames?.nowButton, slotProps?.nowButton?.className)}
        onClick={onNow}
      >
        Now
      </button>
    </div>
  );
}

const TimeClockInner = forwardRef<HTMLDivElement, TimeClockProps>((props, ref): ReactElement => {
  const {
    hourCycle = 12,
    minuteStep = 5,
    showHeader = true,
    showNowButton = false,
    variant = 'bordered',
    size = 'md',
    isDisabled = false,
    isReadOnly = false,
    'aria-label': ariaLabel = 'Time clock',
    classNames,
    slotProps,
    className,
  } = props;
  const ctrl = useTimeClockController(props);
  const styles = useMemo(() => timeClockRecipeFn({ variant, size }), [variant, size]);

  return (
    <fieldset
      ref={ref as React.Ref<HTMLFieldSetElement>}
      aria-label={ariaLabel}
      data-disabled={isDisabled || undefined}
      data-slot="time-clock"
      data-view={ctrl.view}
      {...(slotProps?.base as object)}
      className={cn(
        'm-0 border-0 p-0',
        styles.base(),
        classNames?.base,
        slotProps?.base?.className,
        className,
      )}
    >
      {showHeader ? (
        <TimeClockHeader
          classNames={classNames}
          hourCycle={hourCycle}
          isDisabled={isDisabled}
          isReadOnly={isReadOnly}
          slotProps={slotProps}
          styles={styles}
          value={ctrl.value}
          view={ctrl.view}
          onPeriodChange={ctrl.handlePeriodChange}
          onViewChange={ctrl.setView}
        />
      ) : null}

      <TimeClockDial
        classNames={classNames}
        hourCycle={hourCycle}
        isDisabled={isDisabled}
        isReadOnly={isReadOnly}
        maxTime={ctrl.maxTime}
        minTime={ctrl.minTime}
        minuteStep={minuteStep}
        slotProps={slotProps}
        styles={styles}
        value={ctrl.value}
        view={ctrl.view}
        onKeyAdvance={ctrl.handlePointerComplete}
        onPointerComplete={ctrl.handlePointerComplete}
        onSelectHour={ctrl.handleSelectHour}
        onSelectMinute={ctrl.handleSelectMinute}
      />

      {showNowButton ? (
        <TimeClockFooter
          classNames={classNames}
          slotProps={slotProps}
          styles={styles}
          view={ctrl.view}
          onNow={ctrl.handleNow}
        />
      ) : null}
    </fieldset>
  );
});

TimeClockInner.displayName = 'IdeasUI.TimeClock';

export const TimeClock = memo(TimeClockInner);
TimeClock.displayName = 'IdeasUI.TimeClock';
