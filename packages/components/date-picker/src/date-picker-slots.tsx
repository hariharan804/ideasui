import type { DatePickerProps } from './date-picker.types';
import type { CalendarDate, DatePreset } from '@ideasui/date-core';
import type { datePicker as datePickerRecipe } from '@ideasui/theme/recipes';
import type { ReactElement, RefObject } from 'react';

import { isSameDay } from '@ideasui/date-core';
import { cn } from '@ideasui/utils';

import { CALENDAR_ICON, CLEAR_ICON } from './date-picker-icons';

export function DatePickerPresetsList({
  presets,
  selectedDate,
  styles,
  className,
  onSelect,
}: Readonly<{
  readonly presets: readonly DatePreset<CalendarDate>[];
  readonly selectedDate: CalendarDate | null;
  readonly styles: ReturnType<typeof datePickerRecipe>;
  readonly className?: string;
  readonly onSelect: (date: CalendarDate) => void;
}>): ReactElement | null {
  if (presets.length === 0) {
    return null;
  }

  return (
    <div className={cn(styles.presets(), className)} data-slot="date-picker-presets">
      {presets.map((preset) => {
        const isActive = selectedDate ? isSameDay(selectedDate, preset.value) : false;

        return (
          <button
            key={preset.id}
            className={styles.presetButton()}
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

export function DatePickerMeta({
  description,
  descriptionId,
  errorMessage,
  errorId,
  isInvalid,
  styles,
  classNames,
  slotProps,
}: Readonly<{
  readonly description?: DatePickerProps['description'];
  readonly descriptionId: string;
  readonly errorMessage?: DatePickerProps['errorMessage'];
  readonly errorId: string;
  readonly isInvalid: boolean;
  readonly styles: ReturnType<typeof datePickerRecipe>;
  readonly classNames?: DatePickerProps['classNames'];
  readonly slotProps?: DatePickerProps['slotProps'];
}>): ReactElement {
  return (
    <>
      {description !== undefined && !isInvalid && (
        <p
          data-slot="date-picker-description"
          id={descriptionId}
          {...slotProps?.description}
          className={cn(
            styles.description(),
            classNames?.description,
            slotProps?.description?.className,
          )}
        >
          {description}
        </p>
      )}
      {isInvalid && errorMessage !== undefined ? (
        <p
          data-slot="date-picker-error"
          id={errorId}
          role="alert"
          {...slotProps?.error}
          className={cn(styles.error(), classNames?.error, slotProps?.error?.className)}
        >
          {errorMessage}
        </p>
      ) : null}
    </>
  );
}

export function DatePickerLabelSlot({
  label,
  triggerId,
  isRequired,
  styles,
  classNames,
  labelSlotProps,
}: Readonly<{
  readonly label?: DatePickerProps['label'];
  readonly triggerId: string;
  readonly isRequired: boolean;
  readonly styles: ReturnType<typeof datePickerRecipe>;
  readonly classNames?: DatePickerProps['classNames'];
  readonly labelSlotProps?: NonNullable<DatePickerProps['slotProps']>['label'];
}>): ReactElement | null {
  if (label === undefined) {
    return null;
  }

  return (
    <label
      data-slot="date-picker-label"
      htmlFor={triggerId}
      {...labelSlotProps}
      className={cn(styles.label(), classNames?.label, labelSlotProps?.className)}
    >
      {label}
      {isRequired ? (
        <span aria-hidden="true" className="text-danger">
          *
        </span>
      ) : null}
    </label>
  );
}

export function DatePickerTrigger({
  triggerRef,
  triggerId,
  describedBy,
  ariaLabel,
  placeholder,
  displayValue,
  isOpen,
  isDisabled,
  isInvalid,
  canClear,
  styles,
  classNames,
  slotProps,
  onToggleOpen,
  onClear,
}: Readonly<{
  readonly triggerRef: RefObject<HTMLButtonElement | null>;
  readonly triggerId: string;
  readonly describedBy?: string;
  readonly ariaLabel?: string;
  readonly placeholder: string;
  readonly displayValue: string | null;
  readonly isOpen: boolean;
  readonly isDisabled: boolean;
  readonly isInvalid: boolean;
  readonly canClear: boolean;
  readonly styles: ReturnType<typeof datePickerRecipe>;
  readonly classNames?: DatePickerProps['classNames'];
  readonly slotProps?: DatePickerProps['slotProps'];
  readonly onToggleOpen: () => void;
  readonly onClear: () => void;
}>): ReactElement {
  return (
    <div
      data-disabled={isDisabled || undefined}
      data-invalid={isInvalid || undefined}
      data-slot="date-picker-trigger-wrapper"
      {...slotProps?.triggerWrapper}
      className={cn(
        styles.triggerWrapper(),
        classNames?.triggerWrapper,
        slotProps?.triggerWrapper?.className,
      )}
    >
      <button
        ref={triggerRef}
        aria-describedby={describedBy}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label={ariaLabel}
        data-invalid={isInvalid || undefined}
        data-slot="date-picker-trigger"
        disabled={isDisabled}
        id={triggerId}
        type="button"
        {...slotProps?.trigger}
        className={cn(styles.trigger(), classNames?.trigger, slotProps?.trigger?.className)}
        onClick={onToggleOpen}
      >
        <span
          className={cn(styles.value(), classNames?.value)}
          data-placeholder={!displayValue || undefined}
        >
          {displayValue ?? placeholder}
        </span>
        <span className={styles.icon()}>{CALENDAR_ICON}</span>
      </button>

      {canClear ? (
        <button
          aria-label="Clear date"
          data-slot="date-picker-clear"
          type="button"
          {...slotProps?.clearButton}
          className={cn(
            styles.clearButton(),
            classNames?.clearButton,
            slotProps?.clearButton?.className,
          )}
          onClick={onClear}
        >
          {CLEAR_ICON}
        </button>
      ) : null}
    </div>
  );
}
