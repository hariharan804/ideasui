import type { DatePickerIconPosition, DatePickerProps } from './date-picker.types';
import type { CalendarDate, DatePreset } from '@ideasui/date-core';
import type { datePicker as datePickerRecipe } from '@ideasui/theme/recipes';
import type { ReactElement, ReactNode, RefObject } from 'react';

import { useState } from 'react';
import { isSameDay } from '@ideasui/date-core';
import { cn } from '@ideasui/utils';

import { CALENDAR_ICON, CLEAR_ICON } from './date-picker-icons';

export function DatePickerPresetsList({
  presets,
  selectedDate,
  styles,
  className,
  buttonClassName,
  slotProps,
  onSelect,
}: Readonly<{
  readonly presets: readonly DatePreset<CalendarDate>[];
  readonly selectedDate: CalendarDate | null;
  readonly styles: ReturnType<typeof datePickerRecipe>;
  readonly className?: string;
  readonly buttonClassName?: string;
  readonly slotProps?: NonNullable<DatePickerProps['slotProps']>['presets'];
  readonly onSelect: (date: CalendarDate) => void;
}>): ReactElement | null {
  if (presets.length === 0) {
    return null;
  }

  return (
    <div
      data-slot="date-picker-presets"
      {...slotProps}
      className={cn(styles.presets(), className, slotProps?.className)}
    >
      {presets.map((preset) => {
        const isActive = selectedDate ? isSameDay(selectedDate, preset.value) : false;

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
  readonly classNames?: NonNullable<DatePickerProps['classNames']>;
  readonly slotProps?: NonNullable<DatePickerProps['slotProps']>;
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
  readonly classNames?: NonNullable<DatePickerProps['classNames']>;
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

function DatePickerClearButton({
  clearIcon,
  className,
  slotProps,
  onClear,
}: Readonly<{
  readonly clearIcon?: ReactNode;
  readonly className: string;
  readonly slotProps?: NonNullable<DatePickerProps['slotProps']>['clearButton'];
  readonly onClear: () => void;
}>): ReactElement {
  return (
    <button
      aria-label="Clear date"
      data-slot="date-picker-clear"
      type="button"
      {...slotProps}
      className={cn(className, slotProps?.className)}
      onClick={onClear}
    >
      {clearIcon ?? CLEAR_ICON}
    </button>
  );
}

interface TriggerCommonProps {
  readonly triggerRef: RefObject<HTMLDivElement | null>;
  readonly triggerId: string;
  readonly describedBy?: string;
  readonly ariaLabel?: string;
  readonly placeholder: string;
  readonly displayValue: string | null;
  readonly icon?: ReactNode;
  readonly iconPosition: DatePickerIconPosition;
  readonly clearIcon?: ReactNode;
  readonly allowInput?: boolean;
  readonly isOpen: boolean;
  readonly isDisabled: boolean;
  readonly isReadOnly?: boolean;
  readonly isInvalid: boolean;
  readonly canClear: boolean;
  readonly styles: ReturnType<typeof datePickerRecipe>;
  readonly classNames?: NonNullable<DatePickerProps['classNames']>;
  readonly slotProps?: NonNullable<DatePickerProps['slotProps']>;
  readonly onToggleOpen: () => void;
  readonly onClear: () => void;
  readonly onCommitText?: (raw: string) => void;
}

function DatePickerEditableTrigger(
  props: Readonly<TriggerCommonProps & { readonly iconNode: ReactElement }>,
): ReactElement {
  const {
    triggerRef,
    triggerId,
    describedBy,
    ariaLabel,
    placeholder,
    displayValue,
    iconNode,
    iconPosition,
    clearIcon,
    isOpen,
    isDisabled,
    isReadOnly,
    isInvalid,
    canClear,
    styles,
    classNames,
    slotProps,
    onToggleOpen,
    onClear,
    onCommitText,
  } = props;
  const [draft, setDraft] = useState<string | null>(null);
  const currentValue = draft ?? displayValue ?? '';
  const commitDraft = (): void => {
    if (draft !== null) {
      onCommitText?.(draft);
      setDraft(null);
    }
  };
  const openBtn = (
    <button
      aria-expanded={isOpen}
      aria-haspopup="dialog"
      aria-label="Open calendar"
      className={cn(
        'text-content-muted hover:text-content-primary inline-flex shrink-0 cursor-pointer items-center justify-center rounded p-0.5 transition-colors disabled:pointer-events-none',
        iconPosition === 'start' ? 'ms-2.5' : 'me-2.5',
      )}
      disabled={isDisabled}
      type="button"
      onClick={onToggleOpen}
    >
      {iconNode}
    </button>
  );

  return (
    <div
      ref={triggerRef}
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
      {iconPosition === 'start' ? openBtn : null}
      <input
        aria-describedby={describedBy}
        aria-invalid={isInvalid || undefined}
        aria-label={ariaLabel}
        className={cn(
          styles.trigger(),
          styles.value(),
          'placeholder:text-content-muted cursor-text bg-transparent',
          classNames?.trigger,
          classNames?.value,
        )}
        data-slot="date-picker-input"
        disabled={isDisabled}
        id={triggerId}
        placeholder={placeholder}
        readOnly={isReadOnly}
        type="text"
        value={currentValue}
        onBlur={commitDraft}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            event.preventDefault();
            commitDraft();
          }
        }}
      />
      {canClear ? (
        <DatePickerClearButton
          className={cn(styles.clearButton(), classNames?.clearButton)}
          clearIcon={clearIcon}
          slotProps={slotProps?.clearButton}
          onClear={onClear}
        />
      ) : null}
      {iconPosition === 'end' ? openBtn : null}
    </div>
  );
}

function DatePickerButtonTrigger(
  props: Readonly<TriggerCommonProps & { readonly iconNode: ReactElement }>,
): ReactElement {
  const {
    triggerRef,
    triggerId,
    describedBy,
    ariaLabel,
    placeholder,
    displayValue,
    iconNode,
    iconPosition,
    clearIcon,
    isOpen,
    isDisabled,
    isInvalid,
    canClear,
    styles,
    classNames,
    slotProps,
    onToggleOpen,
    onClear,
  } = props;

  return (
    <div
      ref={triggerRef}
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
        aria-describedby={describedBy}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label={ariaLabel}
        data-icon-position={iconPosition}
        data-invalid={isInvalid || undefined}
        data-slot="date-picker-trigger"
        disabled={isDisabled}
        id={triggerId}
        type="button"
        {...slotProps?.trigger}
        className={cn(styles.trigger(), classNames?.trigger, slotProps?.trigger?.className)}
        onClick={onToggleOpen}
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
        <DatePickerClearButton
          className={cn(styles.clearButton(), classNames?.clearButton)}
          clearIcon={clearIcon}
          slotProps={slotProps?.clearButton}
          onClear={onClear}
        />
      ) : null}
    </div>
  );
}

export function DatePickerTrigger(props: Readonly<TriggerCommonProps>): ReactElement {
  const { icon, allowInput = false, styles, classNames, slotProps } = props;
  const iconNode = (
    <span
      data-slot="date-picker-icon"
      {...slotProps?.icon}
      className={cn(styles.icon(), classNames?.icon, slotProps?.icon?.className)}
    >
      {icon ?? CALENDAR_ICON}
    </span>
  );

  return allowInput ? (
    <DatePickerEditableTrigger {...props} iconNode={iconNode} />
  ) : (
    <DatePickerButtonTrigger {...props} iconNode={iconNode} />
  );
}
