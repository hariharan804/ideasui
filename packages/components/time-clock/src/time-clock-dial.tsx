import type {
  TimeClockClassNames,
  TimeClockSlotProps,
  TimeClockValue,
  TimeClockView,
} from './time-clock.types';
import type { DialStop } from './time-clock-geometry';
import type { TimeClockReturnType } from '@ideasui/theme/recipes';
import type { KeyboardEvent, PointerEvent, ReactElement, RefObject } from 'react';

import { useCallback, useRef, useState } from 'react';
import { cn } from '@ideasui/utils';

import {
  DIAL_CENTER,
  formatClockTime,
  getHandCoordinates,
  getValueFromPointer,
  HOUR_12_STOPS,
  HOUR_24_STOPS,
  isClockTimeDisabled,
  isHourStopDisabled,
  MINUTE_STOPS,
  to24Hour,
} from './time-clock-geometry';

function getSelectedStopValue(
  value: TimeClockValue,
  view: TimeClockView,
  hourCycle: 12 | 24,
): number {
  if (view === 'minute') {
    return value.minute;
  }
  if (hourCycle === 24) {
    return value.hour;
  }

  return value.hour % 12 === 0 ? 12 : value.hour % 12;
}

function getDialStops(view: TimeClockView, hourCycle: 12 | 24): readonly DialStop[] {
  if (view === 'minute') {
    return MINUTE_STOPS;
  }

  return hourCycle === 24 ? HOUR_24_STOPS : HOUR_12_STOPS;
}

function getDialAriaBounds(
  view: TimeClockView,
  hourCycle: 12 | 24,
): { readonly min: number; readonly max: number; readonly label: string } {
  if (view === 'minute') {
    return { min: 0, max: 59, label: 'Select minute on clock dial' };
  }

  return {
    min: hourCycle === 24 ? 0 : 1,
    max: hourCycle === 24 ? 23 : 12,
    label: 'Select hour on clock dial',
  };
}

function isStopDisabled(
  stop: DialStop,
  view: TimeClockView,
  hourCycle: 12 | 24,
  value: TimeClockValue,
  minTime: TimeClockValue | null,
  maxTime: TimeClockValue | null,
): boolean {
  if (view === 'minute') {
    return isClockTimeDisabled({ hour: value.hour, minute: stop.value }, minTime, maxTime);
  }
  const period: 'AM' | 'PM' = value.hour >= 12 ? 'PM' : 'AM';
  const hour24 = hourCycle === 24 ? stop.value : to24Hour(stop.value, period);

  return isHourStopDisabled(hour24, minTime, maxTime);
}

function ClockDialSvg({
  hand,
  thumbRadius,
  isDragging,
  handClassName,
}: Readonly<{
  readonly hand: ReturnType<typeof getHandCoordinates>;
  readonly thumbRadius: number;
  readonly isDragging: boolean;
  readonly handClassName: string;
}>): ReactElement {
  return (
    <svg aria-hidden="true" className="pointer-events-none size-full" viewBox="0 0 100 100">
      <line
        className={handClassName}
        data-dragging={isDragging || undefined}
        strokeLinecap="round"
        strokeWidth={1.3}
        x1={DIAL_CENTER}
        x2={hand.x}
        y1={DIAL_CENTER}
        y2={hand.y}
      />
      <circle className="fill-primary" cx={DIAL_CENTER} cy={DIAL_CENTER} r={2.2} />
      <circle
        className={cn(
          'fill-primary transition-[fill,stroke,opacity] duration-150 ease-out motion-reduce:transition-none',
          isDragging && 'transition-none',
        )}
        cx={hand.x}
        cy={hand.y}
        r={thumbRadius}
      />
      {hand.showCenterDot ? (
        <circle
          className={cn(
            'fill-on-primary transition-[fill,stroke,opacity] duration-150 ease-out motion-reduce:transition-none',
            isDragging && 'transition-none',
          )}
          cx={hand.x}
          cy={hand.y}
          r={1.8}
        />
      ) : null}
    </svg>
  );
}

interface DialKeyParams {
  readonly view: TimeClockView;
  readonly value: TimeClockValue;
  readonly minuteStep: number;
  readonly onSelectHour: (h: number) => void;
  readonly onSelectMinute: (m: number) => void;
  readonly onKeyAdvance: () => void;
}

function handleDialKey(event: KeyboardEvent<HTMLDivElement>, params: DialKeyParams): void {
  const { view, value, minuteStep, onSelectHour, onSelectMinute, onKeyAdvance } = params;

  if (event.key === 'Enter') {
    event.preventDefault();
    onKeyAdvance();

    return;
  }
  const isInc = event.key === 'ArrowUp' || event.key === 'ArrowRight';
  const isDec = event.key === 'ArrowDown' || event.key === 'ArrowLeft';

  if (!isInc && !isDec) {
    return;
  }
  event.preventDefault();
  const dir = isInc ? 1 : -1;

  if (view === 'hour') {
    const delta = event.shiftKey ? 3 * dir : dir;

    onSelectHour((value.hour + delta + 24) % 24);

    return;
  }
  const delta = (event.shiftKey ? 15 : Math.max(1, minuteStep)) * dir;

  onSelectMinute((value.minute + delta + 60) % 60);
}

interface DialPointerParams {
  readonly isDisabled: boolean;
  readonly isReadOnly: boolean;
  readonly view: TimeClockView;
  readonly hourCycle: 12 | 24;
  readonly minuteStep: number;
  readonly period: 'AM' | 'PM';
  readonly onSelectHour: (h: number) => void;
  readonly onSelectMinute: (m: number) => void;
  readonly onPointerComplete: () => void;
}

function useDialPointer(
  dialRef: RefObject<HTMLDivElement | null>,
  params: DialPointerParams,
): {
  readonly isDragging: boolean;
  readonly handlePointerDown: (event: PointerEvent<HTMLDivElement>) => void;
  readonly handlePointerMove: (event: PointerEvent<HTMLDivElement>) => void;
  readonly handlePointerUp: (event: PointerEvent<HTMLDivElement>) => void;
} {
  const {
    isDisabled,
    isReadOnly,
    view,
    hourCycle,
    minuteStep,
    period,
    onSelectHour,
    onSelectMinute,
    onPointerComplete,
  } = params;
  const [isDragging, setIsDragging] = useState(false);
  const lastValueRef = useRef<number | null>(null);

  const applyPointerPosition = useCallback(
    (clientX: number, clientY: number) => {
      const node = dialRef.current;

      if (!node || isDisabled || isReadOnly) {
        return;
      }
      const rect = node.getBoundingClientRect();
      const radius = rect.width / 2;

      if (radius <= 0) {
        return;
      }
      const next = getValueFromPointer({
        dx: clientX - (rect.left + radius),
        dy: clientY - (rect.top + radius),
        radius,
        view,
        hourCycle,
        minuteStep,
        period,
      });

      if (lastValueRef.current === next) {
        return;
      }
      lastValueRef.current = next;
      if (view === 'hour') {
        onSelectHour(next);
      } else {
        onSelectMinute(next);
      }
    },
    [
      dialRef,
      isDisabled,
      isReadOnly,
      view,
      hourCycle,
      minuteStep,
      period,
      onSelectHour,
      onSelectMinute,
    ],
  );

  const handlePointerDown = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (isDisabled || isReadOnly) {
        return;
      }
      event.currentTarget.setPointerCapture?.(event.pointerId);
      lastValueRef.current = null;
      setIsDragging(true);
      applyPointerPosition(event.clientX, event.clientY);
    },
    [isDisabled, isReadOnly, applyPointerPosition],
  );
  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (isDragging) {
        applyPointerPosition(event.clientX, event.clientY);
      }
    },
    [isDragging, applyPointerPosition],
  );
  const handlePointerUp = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (!isDragging) {
        return;
      }
      event.currentTarget.releasePointerCapture?.(event.pointerId);
      setIsDragging(false);
      lastValueRef.current = null;
      onPointerComplete();
    },
    [isDragging, onPointerComplete],
  );

  return { isDragging, handlePointerDown, handlePointerMove, handlePointerUp };
}

export function TimeClockDial({
  value,
  view,
  hourCycle,
  minuteStep,
  minTime,
  maxTime,
  isDisabled,
  isReadOnly,
  styles,
  classNames,
  slotProps,
  onSelectHour,
  onSelectMinute,
  onPointerComplete,
  onKeyAdvance,
}: Readonly<{
  readonly value: TimeClockValue;
  readonly view: TimeClockView;
  readonly hourCycle: 12 | 24;
  readonly minuteStep: number;
  readonly minTime: TimeClockValue | null;
  readonly maxTime: TimeClockValue | null;
  readonly isDisabled: boolean;
  readonly isReadOnly: boolean;
  readonly styles: TimeClockReturnType;
  readonly classNames?: TimeClockClassNames;
  readonly slotProps?: TimeClockSlotProps;
  readonly onSelectHour: (hour24: number) => void;
  readonly onSelectMinute: (minute: number) => void;
  readonly onPointerComplete: () => void;
  readonly onKeyAdvance: () => void;
}>): ReactElement {
  const dialRef = useRef<HTMLDivElement>(null);
  const period: 'AM' | 'PM' = value.hour >= 12 ? 'PM' : 'AM';
  const stops = getDialStops(view, hourCycle);
  const aria = getDialAriaBounds(view, hourCycle);
  const hand = getHandCoordinates(value, view, hourCycle);
  const selectedStop = getSelectedStopValue(value, view, hourCycle);
  const thumbRadius = view === 'hour' && hourCycle === 24 && value.hour < 12 ? 7.5 : 9.5;
  const { isDragging, handlePointerDown, handlePointerMove, handlePointerUp } = useDialPointer(
    dialRef,
    {
      isDisabled,
      isReadOnly,
      view,
      hourCycle,
      minuteStep,
      period,
      onSelectHour,
      onSelectMinute,
      onPointerComplete,
    },
  );
  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (!isDisabled && !isReadOnly) {
        handleDialKey(event, {
          view,
          value,
          minuteStep,
          onSelectHour,
          onSelectMinute,
          onKeyAdvance,
        });
      }
    },
    [isDisabled, isReadOnly, view, value, minuteStep, onSelectHour, onSelectMinute, onKeyAdvance],
  );

  return (
    <div
      ref={dialRef}
      aria-disabled={isDisabled || undefined}
      aria-label={aria.label}
      aria-valuemax={aria.max}
      aria-valuemin={aria.min}
      aria-valuenow={selectedStop}
      aria-valuetext={formatClockTime(value, hourCycle)}
      data-dragging={isDragging || undefined}
      data-slot="time-clock-dial"
      dir="ltr"
      role="slider"
      tabIndex={isDisabled ? -1 : 0}
      {...slotProps?.dial}
      className={cn(styles.dial(), classNames?.dial, slotProps?.dial?.className)}
      onKeyDown={handleKeyDown}
      onPointerCancel={handlePointerUp}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      <ClockDialSvg
        hand={hand}
        handClassName={cn(styles.hand(), classNames?.hand)}
        isDragging={isDragging}
        thumbRadius={thumbRadius}
      />

      {stops.map((stop) => (
        <span
          key={stop.value}
          aria-hidden="true"
          className={cn(styles.number(), classNames?.number)}
          data-disabled={
            isStopDisabled(stop, view, hourCycle, value, minTime, maxTime) || undefined
          }
          data-inner={stop.isInner || undefined}
          data-selected={selectedStop === stop.value || undefined}
          data-slot="time-clock-number"
          style={{ left: `${stop.x}%`, top: `${stop.y}%` }}
        >
          {stop.label}
        </span>
      ))}
    </div>
  );
}
