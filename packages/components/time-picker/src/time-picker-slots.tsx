import type { TimePickerIconPosition, TimePickerProps } from './time-picker.types';
import type { timePicker as timePickerRecipe } from '@ideasui/theme/recipes';
import type { ReactElement, ReactNode, RefObject } from 'react';

import { cn } from '@ideasui/utils';

import { CLEAR_ICON, CLOCK_ICON } from './time-picker-icons';

export function TimePickerLabelSlot({
  label,
  triggerId,
  isRequired,
  styles,
  classNames,
  labelSlotProps,
}: Readonly<{
  readonly label?: TimePickerProps['label'];
  readonly triggerId: string;
  readonly isRequired: boolean;
  readonly styles: ReturnType<typeof timePickerRecipe>;
  readonly classNames?: NonNullable<TimePickerProps['classNames']>;
  readonly labelSlotProps?: NonNullable<TimePickerProps['slotProps']>['label'];
}>): ReactElement | null {
  if (label === undefined) {
    return null;
  }

  return (
    <label
      data-slot="time-picker-label"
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

function TimePickerClearButton({
  clearIcon,
  className,
  slotProps,
  onClear,
}: Readonly<{
  readonly clearIcon?: ReactNode;
  readonly className: string;
  readonly slotProps?: NonNullable<TimePickerProps['slotProps']>['clearButton'];
  readonly onClear: () => void;
}>): ReactElement {
  return (
    <button
      aria-label="Clear time"
      data-slot="time-picker-clear"
      type="button"
      {...slotProps}
      className={cn(className, slotProps?.className)}
      onClick={onClear}
    >
      {clearIcon ?? CLEAR_ICON}
    </button>
  );
}

export function TimePickerTrigger({
  triggerRef,
  triggerId,
  describedBy,
  ariaLabel,
  placeholder,
  displayValue,
  icon,
  iconPosition,
  clearIcon,
  isOpen,
  isDisabled,
  isInvalid,
  canClear,
  styles,
  classNames,
  slotProps,
  onToggle,
  onClear,
}: Readonly<{
  readonly triggerRef: RefObject<HTMLButtonElement | null>;
  readonly triggerId: string;
  readonly describedBy?: string;
  readonly ariaLabel?: string;
  readonly placeholder: string;
  readonly displayValue: string | null;
  readonly icon?: ReactNode;
  readonly iconPosition: TimePickerIconPosition;
  readonly clearIcon?: ReactNode;
  readonly isOpen: boolean;
  readonly isDisabled: boolean;
  readonly isInvalid: boolean;
  readonly canClear: boolean;
  readonly styles: ReturnType<typeof timePickerRecipe>;
  readonly classNames?: NonNullable<TimePickerProps['classNames']>;
  readonly slotProps?: NonNullable<TimePickerProps['slotProps']>;
  readonly onToggle: () => void;
  readonly onClear: () => void;
}>): ReactElement {
  const iconNode = (
    <span
      data-slot="time-picker-icon"
      {...slotProps?.icon}
      className={cn(styles.icon(), classNames?.icon, slotProps?.icon?.className)}
    >
      {icon ?? CLOCK_ICON}
    </span>
  );

  return (
    <div
      data-disabled={isDisabled || undefined}
      data-invalid={isInvalid || undefined}
      data-slot="time-picker-trigger-wrapper"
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
        data-icon-position={iconPosition}
        data-invalid={isInvalid || undefined}
        data-slot="time-picker-trigger"
        disabled={isDisabled}
        id={triggerId}
        type="button"
        {...slotProps?.trigger}
        className={cn(styles.trigger(), classNames?.trigger, slotProps?.trigger?.className)}
        onClick={onToggle}
      >
        {iconPosition === 'start' ? iconNode : null}
        <span
          className={cn(styles.value(), classNames?.value)}
          data-placeholder={!displayValue || undefined}
        >
          {displayValue ?? placeholder}
        </span>
        {iconPosition === 'end' ? iconNode : null}
      </button>

      {canClear ? (
        <TimePickerClearButton
          className={cn(styles.clearButton(), classNames?.clearButton)}
          clearIcon={clearIcon}
          slotProps={slotProps?.clearButton}
          onClear={onClear}
        />
      ) : null}
    </div>
  );
}

export function TimePickerMeta({
  description,
  descriptionId,
  errorMessage,
  errorId,
  isInvalid,
  styles,
  classNames,
  slotProps,
}: Readonly<{
  readonly description?: TimePickerProps['description'];
  readonly descriptionId: string;
  readonly errorMessage?: TimePickerProps['errorMessage'];
  readonly errorId: string;
  readonly isInvalid: boolean;
  readonly styles: ReturnType<typeof timePickerRecipe>;
  readonly classNames?: NonNullable<TimePickerProps['classNames']>;
  readonly slotProps?: NonNullable<TimePickerProps['slotProps']>;
}>): ReactElement {
  return (
    <>
      {description !== undefined && !isInvalid && (
        <p
          data-slot="time-picker-description"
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
          data-slot="time-picker-error"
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
