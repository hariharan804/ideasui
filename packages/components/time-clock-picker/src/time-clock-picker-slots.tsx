import type { TimeClockPickerIconPosition, TimeClockPickerProps } from './time-clock-picker.types';
import type { TimeClockPickerReturnType } from '@ideasui/theme/recipes';
import type { ReactElement, ReactNode, RefObject } from 'react';

import { useState } from 'react';
import { cn } from '@ideasui/utils';

import { CLEAR_ICON, CLOCK_ICON } from './time-clock-picker-icons';

export function TimeClockPickerLabelSlot({
  label,
  triggerId,
  isRequired,
  styles,
  classNames,
  labelSlotProps,
}: Readonly<{
  readonly label?: TimeClockPickerProps['label'];
  readonly triggerId: string;
  readonly isRequired: boolean;
  readonly styles: TimeClockPickerReturnType;
  readonly classNames?: NonNullable<TimeClockPickerProps['classNames']>;
  readonly labelSlotProps?: NonNullable<TimeClockPickerProps['slotProps']>['label'];
}>): ReactElement | null {
  if (label === undefined) {
    return null;
  }

  return (
    <label
      data-slot="time-clock-picker-label"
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

export function TimeClockPickerMeta({
  description,
  descriptionId,
  errorMessage,
  errorId,
  isInvalid,
  styles,
  classNames,
  slotProps,
}: Readonly<{
  readonly description?: TimeClockPickerProps['description'];
  readonly descriptionId: string;
  readonly errorMessage?: TimeClockPickerProps['errorMessage'];
  readonly errorId: string;
  readonly isInvalid: boolean;
  readonly styles: TimeClockPickerReturnType;
  readonly classNames?: NonNullable<TimeClockPickerProps['classNames']>;
  readonly slotProps?: NonNullable<TimeClockPickerProps['slotProps']>;
}>): ReactElement {
  return (
    <>
      {description !== undefined && !isInvalid && (
        <p
          data-slot="time-clock-picker-description"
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
          data-slot="time-clock-picker-error"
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

function TimeClockPickerClearButton({
  clearIcon,
  className,
  slotProps,
  onClear,
}: Readonly<{
  readonly clearIcon?: ReactNode;
  readonly className: string;
  readonly slotProps?: NonNullable<TimeClockPickerProps['slotProps']>['clearButton'];
  readonly onClear: () => void;
}>): ReactElement {
  return (
    <button
      aria-label="Clear time"
      data-slot="time-clock-picker-clear"
      type="button"
      {...slotProps}
      className={cn(className, slotProps?.className)}
      onClick={onClear}
    >
      {clearIcon ?? CLEAR_ICON}
    </button>
  );
}

interface ClockTriggerProps {
  readonly triggerRef: RefObject<HTMLDivElement | null>;
  readonly triggerId: string;
  readonly describedBy?: string;
  readonly ariaLabel?: string;
  readonly placeholder: string;
  readonly displayValue: string | null;
  readonly icon?: ReactNode;
  readonly iconPosition: TimeClockPickerIconPosition;
  readonly clearIcon?: ReactNode;
  readonly allowInput?: boolean;
  readonly isOpen: boolean;
  readonly isDisabled: boolean;
  readonly isReadOnly?: boolean;
  readonly isInvalid: boolean;
  readonly canClear: boolean;
  readonly styles: TimeClockPickerReturnType;
  readonly classNames?: NonNullable<TimeClockPickerProps['classNames']>;
  readonly slotProps?: NonNullable<TimeClockPickerProps['slotProps']>;
  readonly onToggleOpen: () => void;
  readonly onClear: () => void;
  readonly onCommitText?: (raw: string) => void;
}

function TimeClockPickerEditableTrigger(
  props: Readonly<ClockTriggerProps & { readonly iconNode: ReactElement }>,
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
      aria-label="Open clock"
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
      data-slot="time-clock-picker-trigger-wrapper"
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
        data-slot="time-clock-picker-input"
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
        <TimeClockPickerClearButton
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

function TimeClockPickerButtonTrigger(
  props: Readonly<ClockTriggerProps & { readonly iconNode: ReactElement }>,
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
      data-slot="time-clock-picker-trigger-wrapper"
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
        data-slot="time-clock-picker-trigger"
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
          data-slot="time-clock-picker-value"
        >
          {displayValue ?? placeholder}
        </span>
        {iconPosition === 'end' ? iconNode : null}
      </button>

      {canClear ? (
        <TimeClockPickerClearButton
          className={cn(styles.clearButton(), classNames?.clearButton)}
          clearIcon={clearIcon}
          slotProps={slotProps?.clearButton}
          onClear={onClear}
        />
      ) : null}
    </div>
  );
}

export function TimeClockPickerTrigger(props: Readonly<ClockTriggerProps>): ReactElement {
  const { icon, allowInput = false, styles, classNames, slotProps } = props;
  const iconNode = (
    <span
      data-slot="time-clock-picker-icon"
      {...slotProps?.icon}
      className={cn(styles.icon(), classNames?.icon, slotProps?.icon?.className)}
    >
      {icon ?? CLOCK_ICON}
    </span>
  );

  return allowInput ? (
    <TimeClockPickerEditableTrigger {...props} iconNode={iconNode} />
  ) : (
    <TimeClockPickerButtonTrigger {...props} iconNode={iconNode} />
  );
}
