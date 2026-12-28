import type { TimePreset, TimeValue } from './time-picker.types';
import type { timePicker as timePickerRecipe } from '@ideasui/theme/recipes';
import type { ReactElement } from 'react';

import { memo, useCallback, useMemo } from 'react';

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

interface TimeOptionItem {
  readonly key: string | number;
  readonly label: string;
  readonly selected: boolean;
  readonly disabled: boolean;
}

const TimeColumn = memo(function TimeColumn({
  header,
  ariaLabel,
  items,
  styles,
  onPick,
}: Readonly<{
  readonly header: string;
  readonly ariaLabel: string;
  readonly items: readonly TimeOptionItem[];
  readonly styles: ReturnType<typeof timePickerRecipe>;
  readonly onPick: (key: string | number) => void;
}>): ReactElement {
  return (
    <div>
      <div className={styles.columnHeader()}>{header}</div>
      <div aria-label={ariaLabel} className={styles.column()} role="listbox">
        {items.map((item) => (
          <button
            key={item.key}
            aria-selected={item.selected}
            className={styles.option()}
            data-disabled={item.disabled || undefined}
            data-selected={item.selected || undefined}
            disabled={item.disabled}
            role="option"
            type="button"
            onClick={() => onPick(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
});

TimeColumn.displayName = 'IdeasUI.TimeColumn';

export interface TimePickerPanelProps {
  readonly styles: ReturnType<typeof timePickerRecipe>;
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

function TimePickerPresetsList({
  presets,
  selectedTime,
  showSeconds,
  styles,
  onSelect,
  onDone,
}: Readonly<{
  readonly presets: readonly TimePreset[];
  readonly selectedTime: TimeValue | null;
  readonly showSeconds: boolean;
  readonly styles: ReturnType<typeof timePickerRecipe>;
  readonly onSelect: (next: TimeValue) => void;
  readonly onDone: () => void;
}>): ReactElement | null {
  if (presets.length === 0) {
    return null;
  }

  return (
    <div className={styles.presets()}>
      {presets.map((preset) => (
        <button
          key={preset.id}
          className={styles.presetButton()}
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

function TimePickerFooter({
  showNowButton,
  styles,
  onNow,
  onDone,
}: Readonly<{
  readonly showNowButton: boolean;
  readonly styles: ReturnType<typeof timePickerRecipe>;
  readonly onNow: () => void;
  readonly onDone: () => void;
}>): ReactElement {
  return (
    <div className={styles.footer()}>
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
  hourCycle,
  period,
  activeHour,
  activeHour12,
  activeMinute,
  activeSecond,
  onSelect,
}: Readonly<{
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
  const handlePickHour = useCallback(
    (key: string | number) => {
      const hr = Number(key);
      const targetHour = hourCycle === 24 ? hr : to24Hour(hr, period);

      onSelect({ hour: targetHour, minute: activeMinute, second: activeSecond });
    },
    [hourCycle, period, activeMinute, activeSecond, onSelect],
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
        minute: activeMinute,
        second: activeSecond,
      });
    },
    [activeHour12, activeMinute, activeSecond, onSelect],
  );

  return { handlePickHour, handlePickMinute, handlePickSecond, handlePickPeriod };
}

export function TimePickerPanel({
  styles,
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
  // Key memos on primitive fields so unrelated updates avoid rebuilding all 96+ items.
  const activeHour = activeTime.hour;
  const activeMinute = activeTime.minute;
  const activeSecond = activeTime.second ?? 0;
  const period: 'AM' | 'PM' = activeHour >= 12 ? 'PM' : 'AM';
  const activeHour12 = activeHour % 12 === 0 ? 12 : activeHour % 12;

  const minuteOptions = useMemo(() => buildMinuteOptions(minuteStep), [minuteStep]);
  const resolvedPresets = useMemo(
    () => presets ?? (showPresets ? getDefaultTimePresets(hourCycle) : []),
    [presets, showPresets, hourCycle],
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
      buildNumberItems(
        minuteOptions,
        activeMinute,
        (minute) => ({ hour: activeHour, minute, second: activeSecond }),
        minTime,
        maxTime,
      ),
    [minuteOptions, activeHour, activeMinute, activeSecond, minTime, maxTime],
  );
  const secondItems = useMemo(
    () =>
      showSeconds
        ? buildNumberItems(
            SECONDS,
            activeSecond,
            (second) => ({ hour: activeHour, minute: activeMinute, second }),
            minTime,
            maxTime,
          )
        : [],
    [showSeconds, activeHour, activeMinute, activeSecond, minTime, maxTime],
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

  const { handlePickHour, handlePickMinute, handlePickSecond, handlePickPeriod } =
    useTimePickerColumnHandlers({
      hourCycle,
      period,
      activeHour,
      activeHour12,
      activeMinute,
      activeSecond,
      onSelect,
    });

  return (
    <div className={styles.panel()}>
      <div className={styles.columns()}>
        <TimeColumn
          ariaLabel="Hours"
          header="Hr"
          items={hourItems}
          styles={styles}
          onPick={handlePickHour}
        />
        <TimeColumn
          ariaLabel="Minutes"
          header="Min"
          items={minuteItems}
          styles={styles}
          onPick={handlePickMinute}
        />
        {showSeconds ? (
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
        presets={resolvedPresets}
        selectedTime={selectedTime}
        showSeconds={showSeconds}
        styles={styles}
        onDone={onDone}
        onSelect={onSelect}
      />

      <TimePickerFooter
        showNowButton={showNowButton}
        styles={styles}
        onDone={onDone}
        onNow={onNow}
      />
    </div>
  );
}
