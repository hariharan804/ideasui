import type {
  TimePickerClassNames,
  TimePickerMode,
  TimePickerProps,
  TimePreset,
  TimeValue,
} from './time-picker.types';
import type { timePicker as timePickerRecipe } from '@ideasui/theme/recipes';
import type { ReactElement } from 'react';
import type { TimeOptionItem } from './time-picker-column';

import { useCallback, useMemo } from 'react';
import { cn } from '@ideasui/utils';

import { TimeColumn } from './time-picker-column';
import {
  buildMinuteOptions,
  getDefaultTimePresets,
  isTimeDisabled,
  isTimeEqual,
  padTwo,
  to24Hour,
} from './time-picker-utils';

const HOURS_24 = Array.from({ length: 24 }, (_, i) => i);
const HOURS_12 = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as const;
const SECONDS = Array.from({ length: 60 }, (_, i) => i);
const PERIODS = ['AM', 'PM'] as const;

interface BuildHourItemsArgs {
  readonly hourCycle: 12 | 24;
  readonly period: 'AM' | 'PM';
  readonly activeHour: number;
  readonly activeHour12: number;
  readonly activeMinute: number;
  readonly activeSecond: number;
  readonly minTime: TimeValue | null;
  readonly maxTime: TimeValue | null;
}

function buildHourItems(args: Readonly<BuildHourItemsArgs>): TimeOptionItem[] {
  const {
    hourCycle,
    period,
    activeHour,
    activeHour12,
    activeMinute,
    activeSecond,
    minTime,
    maxTime,
  } = args;
  const list = hourCycle === 24 ? HOURS_24 : HOURS_12;

  return list.map((hr) => {
    const targetHour = hourCycle === 24 ? hr : to24Hour(hr, period);

    return {
      key: hr,
      label: padTwo(hr),
      selected: hourCycle === 24 ? activeHour === hr : activeHour12 === hr,
      disabled: isTimeDisabled(
        { hour: targetHour, minute: activeMinute, second: activeSecond },
        minTime,
        maxTime,
      ),
    };
  });
}

function buildNumberItems(
  values: readonly number[],
  activeValue: number,
  makeTime: (value: number) => TimeValue,
  minTime: TimeValue | null,
  maxTime: TimeValue | null,
): TimeOptionItem[] {
  return values.map((val) => ({
    key: val,
    label: padTwo(val),
    selected: activeValue === val,
    disabled: isTimeDisabled(makeTime(val), minTime, maxTime),
  }));
}

function TimePickerPresetsList({
  presets,
  selectedTime,
  showSeconds,
  styles,
  className,
  buttonClassName,
  slotProps,
  onSelect,
  onDone,
}: Readonly<{
  readonly presets: readonly TimePreset[];
  readonly selectedTime: TimeValue | null;
  readonly showSeconds: boolean;
  readonly styles: ReturnType<typeof timePickerRecipe>;
  readonly className?: string;
  readonly buttonClassName?: string;
  readonly slotProps?: NonNullable<TimePickerProps['slotProps']>['presets'];
  readonly onSelect: (next: TimeValue) => void;
  readonly onDone: () => void;
}>): ReactElement | null {
  if (presets.length === 0) {
    return null;
  }

  return (
    <div
      data-slot="time-picker-presets"
      {...slotProps}
      className={cn(styles.presets(), className, slotProps?.className)}
    >
      {presets.map((preset) => (
        <button
          key={preset.id}
          className={cn(styles.presetButton(), buttonClassName)}
          data-active={isTimeEqual(selectedTime, preset.value, showSeconds) || undefined}
          type="button"
          onClick={() => {
            onSelect(preset.value);
            onDone();
          }}
        >
          {preset.label}
        </button>
      ))}
    </div>
  );
}

function TimePickerFooter({
  showNowButton,
  styles,
  className,
  slotProps,
  onNow,
  onDone,
}: Readonly<{
  readonly showNowButton: boolean;
  readonly styles: ReturnType<typeof timePickerRecipe>;
  readonly className?: string;
  readonly slotProps?: NonNullable<TimePickerProps['slotProps']>['footer'];
  readonly onNow: () => void;
  readonly onDone: () => void;
}>): ReactElement {
  return (
    <div
      data-slot="time-picker-footer"
      {...slotProps}
      className={cn(styles.footer(), className, slotProps?.className)}
    >
      {showNowButton ? (
        <button className={styles.nowButton()} type="button" onClick={onNow}>
          Now
        </button>
      ) : (
        <span />
      )}
      <button className={styles.nowButton()} type="button" onClick={onDone}>
        Done
      </button>
    </div>
  );
}

function useTimePickerColumnHandlers({
  pickerMode,
  hourCycle,
  period,
  activeHour,
  activeHour12,
  activeMinute,
  activeSecond,
  onSelect,
}: Readonly<{
  readonly pickerMode: TimePickerMode;
  readonly hourCycle: 12 | 24;
  readonly period: 'AM' | 'PM';
  readonly activeHour: number;
  readonly activeHour12: number;
  readonly activeMinute: number;
  readonly activeSecond: number;
  readonly onSelect: (next: TimeValue) => void;
}>): {
  readonly handlePickHour: (key: string | number) => void;
  readonly handlePickMinute: (key: string | number) => void;
  readonly handlePickSecond: (key: string | number) => void;
  readonly handlePickPeriod: (key: string | number) => void;
} {
  const isHourOnly = pickerMode === 'hour';
  const handlePickHour = useCallback(
    (key: string | number) => {
      const hr = Number(key);
      const targetHour = hourCycle === 24 ? hr : to24Hour(hr, period);

      onSelect({
        hour: targetHour,
        minute: isHourOnly ? 0 : activeMinute,
        second: isHourOnly ? 0 : activeSecond,
      });
    },
    [hourCycle, period, isHourOnly, activeMinute, activeSecond, onSelect],
  );
  const handlePickMinute = useCallback(
    (key: string | number) => {
      onSelect({ hour: activeHour, minute: Number(key), second: activeSecond });
    },
    [activeHour, activeSecond, onSelect],
  );
  const handlePickSecond = useCallback(
    (key: string | number) => {
      onSelect({ hour: activeHour, minute: activeMinute, second: Number(key) });
    },
    [activeHour, activeMinute, onSelect],
  );
  const handlePickPeriod = useCallback(
    (key: string | number) => {
      const nextPeriod = key === 'PM' ? 'PM' : 'AM';

      onSelect({
        hour: to24Hour(activeHour12, nextPeriod),
        minute: isHourOnly ? 0 : activeMinute,
        second: isHourOnly ? 0 : activeSecond,
      });
    },
    [activeHour12, isHourOnly, activeMinute, activeSecond, onSelect],
  );

  return { handlePickHour, handlePickMinute, handlePickSecond, handlePickPeriod };
}

export interface TimePickerPanelProps {
  readonly styles: ReturnType<typeof timePickerRecipe>;
  readonly classNames?: TimePickerClassNames;
  readonly presetsSlotProps?: NonNullable<TimePickerProps['slotProps']>['presets'];
  readonly footerSlotProps?: NonNullable<TimePickerProps['slotProps']>['footer'];
  readonly pickerMode: TimePickerMode;
  readonly hourCycle: 12 | 24;
  readonly minuteStep: number;
  readonly showSeconds: boolean;
  readonly activeTime: TimeValue;
  readonly selectedTime: TimeValue | null;
  readonly minTime: TimeValue | null;
  readonly maxTime: TimeValue | null;
  readonly presets?: readonly TimePreset[];
  readonly showPresets: boolean;
  readonly showNowButton: boolean;
  readonly onSelect: (next: TimeValue) => void;
  readonly onNow: () => void;
  readonly onDone: () => void;
}

interface TimePickerItemsArgs {
  readonly isHourOnly: boolean;
  readonly hourCycle: 12 | 24;
  readonly minuteStep: number;
  readonly showSeconds: boolean;
  readonly activeHour: number;
  readonly activeHour12: number;
  readonly activeMinute: number;
  readonly activeSecond: number;
  readonly period: 'AM' | 'PM';
  readonly minTime: TimeValue | null;
  readonly maxTime: TimeValue | null;
}

function useTimePickerItems(args: Readonly<TimePickerItemsArgs>): {
  readonly hourItems: readonly TimeOptionItem[];
  readonly minuteItems: readonly TimeOptionItem[];
  readonly secondItems: readonly TimeOptionItem[];
  readonly periodItems: readonly TimeOptionItem[];
} {
  const {
    isHourOnly,
    hourCycle,
    minuteStep,
    showSeconds,
    activeHour,
    activeHour12,
    activeMinute,
    activeSecond,
    period,
    minTime,
    maxTime,
  } = args;
  const minuteOptions = useMemo(
    () => (isHourOnly ? [] : buildMinuteOptions(minuteStep)),
    [isHourOnly, minuteStep],
  );
  const hourItems = useMemo(
    () =>
      buildHourItems({
        hourCycle,
        period,
        activeHour,
        activeHour12,
        activeMinute,
        activeSecond,
        minTime,
        maxTime,
      }),
    [hourCycle, period, activeHour, activeHour12, activeMinute, activeSecond, minTime, maxTime],
  );
  const minuteItems = useMemo(
    () =>
      isHourOnly
        ? []
        : buildNumberItems(
            minuteOptions,
            activeMinute,
            (minute) => ({ hour: activeHour, minute, second: activeSecond }),
            minTime,
            maxTime,
          ),
    [isHourOnly, minuteOptions, activeHour, activeMinute, activeSecond, minTime, maxTime],
  );
  const secondItems = useMemo(
    () =>
      !isHourOnly && showSeconds
        ? buildNumberItems(
            SECONDS,
            activeSecond,
            (second) => ({ hour: activeHour, minute: activeMinute, second }),
            minTime,
            maxTime,
          )
        : [],
    [isHourOnly, showSeconds, activeHour, activeMinute, activeSecond, minTime, maxTime],
  );
  const periodItems = useMemo<TimeOptionItem[]>(
    () =>
      PERIODS.map((nextPeriod) => ({
        key: nextPeriod,
        label: nextPeriod,
        selected: period === nextPeriod,
        disabled: isTimeDisabled(
          { hour: to24Hour(activeHour12, nextPeriod), minute: activeMinute, second: activeSecond },
          minTime,
          maxTime,
        ),
      })),
    [activeHour12, period, activeMinute, activeSecond, minTime, maxTime],
  );

  return { hourItems, minuteItems, secondItems, periodItems };
}

export function TimePickerPanel({
  styles,
  classNames,
  presetsSlotProps,
  footerSlotProps,
  pickerMode,
  hourCycle,
  minuteStep,
  showSeconds,
  activeTime,
  selectedTime,
  minTime,
  maxTime,
  presets,
  showPresets,
  showNowButton,
  onSelect,
  onNow,
  onDone,
}: Readonly<TimePickerPanelProps>): ReactElement {
  const isHourOnly = pickerMode === 'hour';
  const activeHour = activeTime.hour;
  const activeMinute = isHourOnly ? 0 : activeTime.minute;
  const activeSecond = isHourOnly ? 0 : (activeTime.second ?? 0);
  const period: 'AM' | 'PM' = activeHour >= 12 ? 'PM' : 'AM';
  const activeHour12 = activeHour % 12 === 0 ? 12 : activeHour % 12;

  const resolvedPresets = useMemo(
    () => presets ?? (showPresets ? getDefaultTimePresets(hourCycle) : []),
    [presets, showPresets, hourCycle],
  );
  const { hourItems, minuteItems, secondItems, periodItems } = useTimePickerItems({
    isHourOnly,
    hourCycle,
    minuteStep,
    showSeconds,
    activeHour,
    activeHour12,
    activeMinute,
    activeSecond,
    period,
    minTime,
    maxTime,
  });

  const { handlePickHour, handlePickMinute, handlePickSecond, handlePickPeriod } =
    useTimePickerColumnHandlers({
      pickerMode,
      hourCycle,
      period,
      activeHour,
      activeHour12,
      activeMinute,
      activeSecond,
      onSelect,
    });

  return (
    <div className={cn(styles.panel(), classNames?.panel)}>
      <div className={styles.columns()}>
        <TimeColumn
          ariaLabel="Hours"
          header="Hr"
          items={hourItems}
          styles={styles}
          onPick={handlePickHour}
        />
        {!isHourOnly && (
          <TimeColumn
            ariaLabel="Minutes"
            header="Min"
            items={minuteItems}
            styles={styles}
            onPick={handlePickMinute}
          />
        )}
        {!isHourOnly && showSeconds ? (
          <TimeColumn
            ariaLabel="Seconds"
            header="Sec"
            items={secondItems}
            styles={styles}
            onPick={handlePickSecond}
          />
        ) : null}
        {hourCycle === 12 && (
          <TimeColumn
            ariaLabel="AM or PM"
            header="Period"
            items={periodItems}
            styles={styles}
            onPick={handlePickPeriod}
          />
        )}
      </div>

      <TimePickerPresetsList
        buttonClassName={classNames?.presetButton}
        className={classNames?.presets}
        presets={resolvedPresets}
        selectedTime={selectedTime}
        showSeconds={showSeconds}
        slotProps={presetsSlotProps}
        styles={styles}
        onDone={onDone}
        onSelect={onSelect}
      />

      <TimePickerFooter
        className={classNames?.footer}
        showNowButton={showNowButton}
        slotProps={footerSlotProps}
        styles={styles}
        onDone={onDone}
        onNow={onNow}
      />
    </div>
  );
}
