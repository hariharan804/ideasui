import type { DateRangePickerIconPosition, DateRangePickerProps } from './date-range-picker.types';
import type { DateRangePickerReturnType } from '@ideasui/theme/recipes';
import type { ReactElement, ReactNode, RefObject } from 'react';

import { useState } from 'react';
import { cn } from '@ideasui/utils';

import { CALENDAR_RANGE_ICON, CLEAR_ICON } from './date-range-picker-icons';

export function DateRangePickerLabelSlot({
  label,
  triggerId,
  isRequired,
  styles,
  classNames,
  labelSlotProps,
}: Readonly<{
  readonly label?: DateRangePickerProps['label'];
  readonly triggerId: string;
  readonly isRequired: boolean;
  readonly styles: DateRangePickerReturnType;
  readonly classNames?: NonNullable<DateRangePickerProps['classNames']>;
  readonly labelSlotProps?: NonNullable<DateRangePickerProps['slotProps']>['label'];
}>): ReactElement | null {
  if (label === undefined) {
    return null;
  }

  return (
    <label
      data-slot="date-range-picker-label"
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

export function DateRangePickerMeta({
  description,
  descriptionId,
  errorMessage,
  errorId,
  isInvalid,
  styles,
  classNames,
  slotProps,
}: Readonly<{
  readonly description?: DateRangePickerProps['description'];
  readonly descriptionId: string;
  readonly errorMessage?: DateRangePickerProps['errorMessage'];
  readonly errorId: string;
  readonly isInvalid: boolean;
  readonly styles: DateRangePickerReturnType;
  readonly classNames?: NonNullable<DateRangePickerProps['classNames']>;
  readonly slotProps?: NonNullable<DateRangePickerProps['slotProps']>;
}>): ReactElement {
  return (
    <>
      {description !== undefined && !isInvalid && (
        <p
          data-slot="date-range-picker-description"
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
          data-slot="date-range-picker-error"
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

function DateRangePickerClearButton({
  clearIcon,
  className,
  slotProps,
  onClear,
}: Readonly<{
  readonly clearIcon?: ReactNode;
  readonly className: string;
  readonly slotProps?: NonNullable<DateRangePickerProps['slotProps']>['clearButton'];
  readonly onClear: () => void;
}>): ReactElement {
  return (
    <button
      aria-label="Clear date range"
      data-slot="date-range-picker-clear"
      type="button"
      {...slotProps}
      className={cn(className, slotProps?.className)}
      onClick={onClear}
    >
      {clearIcon ?? CLEAR_ICON}
    </button>
  );
}

interface RangeTriggerProps {
  readonly triggerRef: RefObject<HTMLDivElement | null>;
  readonly triggerId: string;
  readonly describedBy?: string;
  readonly ariaLabel?: string;
  readonly placeholder: string;
  readonly displayValue: string | null;
  readonly icon?: ReactNode;
  readonly iconPosition: DateRangePickerIconPosition;
  readonly clearIcon?: ReactNode;
  readonly allowInput?: boolean;
  readonly isOpen: boolean;
  readonly isDisabled: boolean;
  readonly isReadOnly?: boolean;
  readonly isInvalid: boolean;
  readonly canClear: boolean;
  readonly styles: DateRangePickerReturnType;
  readonly classNames?: NonNullable<DateRangePickerProps['classNames']>;
  readonly slotProps?: NonNullable<DateRangePickerProps['slotProps']>;
  readonly onToggleOpen: () => void;
  readonly onClear: () => void;
  readonly onCommitText?: (raw: string) => void;
}

function DateRangePickerEditableTrigger(
  props: Readonly<RangeTriggerProps & { readonly iconNode: ReactElement }>,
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
      data-slot="date-range-picker-trigger-wrapper"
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
        data-slot="date-range-picker-input"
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
        <DateRangePickerClearButton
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

function DateRangePickerButtonTrigger(
  props: Readonly<RangeTriggerProps & { readonly iconNode: ReactElement }>,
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
      data-slot="date-range-picker-trigger-wrapper"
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
        data-slot="date-range-picker-trigger"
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
          data-slot="date-range-picker-value"
        >
          {displayValue ?? placeholder}
        </span>
        {iconPosition === 'end' ? iconNode : null}
      </button>

      {canClear ? (
        <DateRangePickerClearButton
          className={cn(styles.clearButton(), classNames?.clearButton)}
          clearIcon={clearIcon}
          slotProps={slotProps?.clearButton}
          onClear={onClear}
        />
      ) : null}
    </div>
  );
}

export function DateRangePickerTrigger(props: Readonly<RangeTriggerProps>): ReactElement {
  const { icon, allowInput = false, styles, classNames, slotProps } = props;
  const iconNode = (
    <span
      data-slot="date-range-picker-icon"
      {...slotProps?.icon}
      className={cn(styles.icon(), classNames?.icon, slotProps?.icon?.className)}
    >
      {icon ?? CALENDAR_RANGE_ICON}
    </span>
  );

  return allowInput ? (
    <DateRangePickerEditableTrigger {...props} iconNode={iconNode} />
  ) : (
    <DateRangePickerButtonTrigger {...props} iconNode={iconNode} />
  );
}
