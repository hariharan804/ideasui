import type { DateRangePickerProps } from './date-range-picker.types';
import type { DatePreset, DateRange } from '@ideasui/date-core';
import type { DateRangePickerReturnType } from '@ideasui/theme/recipes';
import type { ReactElement } from 'react';

import { isSameDay } from '@ideasui/date-core';
import { cn } from '@ideasui/utils';

export function DateRangePickerPresets({
  presets,
  selectedRange,
  styles,
  className,
  buttonClassName,
  slotProps,
  onSelect,
}: Readonly<{
  readonly presets: readonly DatePreset<DateRange>[];
  readonly selectedRange: DateRange | null;
  readonly styles: DateRangePickerReturnType;
  readonly className?: string;
  readonly buttonClassName?: string;
  readonly slotProps?: NonNullable<DateRangePickerProps['slotProps']>['presets'];
  readonly onSelect: (range: DateRange) => void;
}>): ReactElement | null {
  if (presets.length === 0) {
    return null;
  }

  return (
    <div
      data-slot="date-range-picker-presets"
      {...slotProps}
      className={cn(styles.presets(), className, slotProps?.className)}
    >
      {presets.map((preset) => {
        const isActive = Boolean(
          selectedRange &&
          isSameDay(selectedRange.start, preset.value.start) &&
          isSameDay(selectedRange.end, preset.value.end),
        );

        return (
          <button
            key={preset.id}
            className={cn(styles.presetButton(), buttonClassName)}
            data-active={isActive || undefined}
            type="button"
            onClick={() => onSelect(preset.value)}
          >
            {preset.label}
          </button>
        );
      })}
    </div>
  );
}
