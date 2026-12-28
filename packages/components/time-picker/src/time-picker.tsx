import type { TimePickerProps, TimeValue } from './time-picker.types';
import type { timePicker as timePickerRecipe } from '@ideasui/theme/recipes';
import type { ReactElement, RefObject } from 'react';

import { forwardRef, useCallback, useId, useMemo, useRef, useState } from 'react';
import { OverlayPositioner } from '@ideasui/overlay';
import { timePicker as timePickerRecipeFn } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { CLEAR_ICON, CLOCK_ICON } from './time-picker-icons';
import { TimePickerPanel } from './time-picker-panel';
import {
  formatTimeDisplay,
  formatTimeISO,
  isTimeDisabled,
  parseTimeInput,
} from './time-picker-utils';

const DEFAULT_ACTIVE_TIME: TimeValue = { hour: 9, minute: 0, second: 0 };

interface TimePickerController {
  readonly isOpen: boolean;
  readonly setOpen: (next: boolean) => void;
  readonly selectedTime: TimeValue | null;
  readonly minTime: TimeValue | null;
  readonly maxTime: TimeValue | null;
  readonly commitValue: (next: TimeValue | null) => void;
  readonly handleNow: () => void;
}

function useTimePickerController(props: Readonly<TimePickerProps>): TimePickerController {
  const {
    value: controlledValue,
    defaultValue,
    onChange,
    isOpen: controlledOpen,
    defaultOpen = false,
    onOpenChange,
    showSeconds = false,
    minTime: rawMinTime,
    maxTime: rawMaxTime,
    isDisabled = false,
    isReadOnly = false,
  } = props;

  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [internalValue, setInternalValue] = useState<TimeValue | null>(() =>
    parseTimeInput(defaultValue),
  );

  const isControlled = controlledValue !== undefined;
  const selectedTime = useMemo(
    () => (isControlled ? parseTimeInput(controlledValue) : internalValue),
    [isControlled, controlledValue, internalValue],
  );
  const isOpen = controlledOpen ?? internalOpen;
  const minTime = useMemo(() => parseTimeInput(rawMinTime), [rawMinTime]);
  const maxTime = useMemo(() => parseTimeInput(rawMaxTime), [rawMaxTime]);

  const setOpen = useCallback(
    (next: boolean) => {
      if (isDisabled || isReadOnly) {
        return;
      }
      if (controlledOpen === undefined) {
        setInternalOpen(next);
      }
      onOpenChange?.(next);
    },
    [controlledOpen, isDisabled, isReadOnly, onOpenChange],
  );

  const commitValue = useCallback(
    (next: TimeValue | null) => {
      if (isDisabled || isReadOnly) {
        return;
      }
      if (!isControlled) {
        setInternalValue(next);
      }
      onChange?.(next);
    },
    [isControlled, isDisabled, isReadOnly, onChange],
  );

  const handleNow = useCallback(() => {
    const now = new Date();
    const next: TimeValue = {
      hour: now.getHours(),
      minute: now.getMinutes(),
      second: showSeconds ? now.getSeconds() : 0,
    };

    if (!isTimeDisabled(next, minTime, maxTime)) {
      commitValue(next);
    }
    setOpen(false);
  }, [showSeconds, minTime, maxTime, commitValue, setOpen]);

  return {
    isOpen,
    setOpen,
    selectedTime,
    minTime,
    maxTime,
    commitValue,
    handleNow,
  };
}

function TimePickerLabelSlot({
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
  readonly classNames?: TimePickerProps['classNames'];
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

function TimePickerTrigger({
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
  onToggle,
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
  readonly styles: ReturnType<typeof timePickerRecipe>;
  readonly classNames?: TimePickerProps['classNames'];
  readonly slotProps?: TimePickerProps['slotProps'];
  readonly onToggle: () => void;
  readonly onClear: () => void;
}>): ReactElement {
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
        data-invalid={isInvalid || undefined}
        data-slot="time-picker-trigger"
        disabled={isDisabled}
        id={triggerId}
        type="button"
        {...slotProps?.trigger}
        className={cn(styles.trigger(), classNames?.trigger, slotProps?.trigger?.className)}
        onClick={onToggle}
      >
        <span
          className={cn(styles.value(), classNames?.value)}
          data-placeholder={!displayValue || undefined}
        >
          {displayValue ?? placeholder}
        </span>
        <span className={styles.icon()}>{CLOCK_ICON}</span>
      </button>

      {canClear ? (
        <button
          aria-label="Clear time"
          data-slot="time-picker-clear"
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

function TimePickerMeta({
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
  readonly classNames?: TimePickerProps['classNames'];
  readonly slotProps?: TimePickerProps['slotProps'];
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

const keepOpen = (): boolean => false;

function buildDescribedBy(
  description: TimePickerProps['description'],
  descriptionId: string,
  isInvalid: boolean,
  errorMessage: TimePickerProps['errorMessage'],
  errorId: string,
): string | undefined {
  const parts: string[] = [];

  if (description) {
    parts.push(descriptionId);
  }
  if (isInvalid && errorMessage) {
    parts.push(errorId);
  }

  return parts.length > 0 ? parts.join(' ') : undefined;
}

interface TimePickerResolvedOptions {
  readonly placeholder: string;
  readonly hourCycle: NonNullable<TimePickerProps['hourCycle']>;
  readonly showSeconds: boolean;
  readonly showNowButton: boolean;
  readonly isClearable: boolean;
  readonly variant: NonNullable<TimePickerProps['variant']>;
  readonly size: NonNullable<TimePickerProps['size']>;
  readonly placement: NonNullable<TimePickerProps['placement']>;
  readonly isDismissable: boolean;
  readonly isKeyboardDismissDisabled: boolean;
  readonly isRequired: boolean;
  readonly isDisabled: boolean;
  readonly isReadOnly: boolean;
  readonly isInvalid: boolean;
}

function resolveTimePickerOptions(props: Readonly<TimePickerProps>): TimePickerResolvedOptions {
  return {
    placeholder: props.placeholder ?? 'Select time',
    hourCycle: props.hourCycle ?? 12,
    showSeconds: props.showSeconds ?? false,
    showNowButton: props.showNowButton ?? true,
    isClearable: props.isClearable ?? true,
    variant: props.variant ?? 'outline',
    size: props.size ?? 'md',
    placement: props.placement ?? 'bottom start',
    isDismissable: props.isDismissable ?? true,
    isKeyboardDismissDisabled: props.isKeyboardDismissDisabled ?? false,
    isRequired: props.isRequired ?? false,
    isDisabled: props.isDisabled ?? false,
    isReadOnly: props.isReadOnly ?? false,
    isInvalid: props.isInvalid ?? false,
  };
}

export const TimePicker = forwardRef<HTMLDivElement, TimePickerProps>(
  (props, ref): ReactElement => {
    const opts = resolveTimePickerOptions(props);
    const {
      id,
      name,
      label,
      description,
      errorMessage,
      minuteStep = 5,
      presets,
      showPresets = false,
      'aria-label': ariaLabel,
      classNames,
      slotProps,
      className,
    } = props;

    const autoId = useId();
    const triggerId = id ?? `ideasui-time-picker-${autoId}`;
    const descriptionId = `${triggerId}-description`;
    const errorId = `${triggerId}-error`;
    const triggerRef = useRef<HTMLButtonElement>(null);

    const { isOpen, setOpen, selectedTime, minTime, maxTime, commitValue, handleNow } =
      useTimePickerController(props);
    const styles = useMemo(
      () => timePickerRecipeFn({ variant: opts.variant, size: opts.size }),
      [opts.variant, opts.size],
    );
    const displayValue = useMemo(
      () => formatTimeDisplay(selectedTime, opts.hourCycle, opts.showSeconds),
      [selectedTime, opts.hourCycle, opts.showSeconds],
    );
    const activeTime: TimeValue = selectedTime ?? DEFAULT_ACTIVE_TIME;
    const handleClear = useCallback(() => commitValue(null), [commitValue]);
    const handleToggle = useCallback(() => setOpen(!isOpen), [isOpen, setOpen]);
    const handleDone = useCallback(() => setOpen(false), [setOpen]);
    const canClear =
      opts.isClearable && Boolean(selectedTime) && !opts.isDisabled && !opts.isReadOnly;
    const describedBy = buildDescribedBy(
      description,
      descriptionId,
      opts.isInvalid,
      errorMessage,
      errorId,
    );

    return (
      <div
        ref={ref}
        className={cn(styles.base(), classNames?.base, className)}
        data-disabled={opts.isDisabled || undefined}
        data-invalid={opts.isInvalid || undefined}
        data-open={isOpen || undefined}
        data-slot="time-picker"
      >
        <TimePickerLabelSlot
          classNames={classNames}
          isRequired={opts.isRequired}
          label={label}
          labelSlotProps={slotProps?.label}
          styles={styles}
          triggerId={triggerId}
        />

        {name ? (
          <input name={name} type="hidden" value={formatTimeISO(selectedTime, opts.showSeconds)} />
        ) : null}

        <TimePickerTrigger
          ariaLabel={ariaLabel}
          canClear={canClear}
          classNames={classNames}
          describedBy={describedBy}
          displayValue={displayValue}
          isDisabled={opts.isDisabled}
          isInvalid={opts.isInvalid}
          isOpen={isOpen}
          placeholder={opts.placeholder}
          slotProps={slotProps}
          styles={styles}
          triggerId={triggerId}
          triggerRef={triggerRef}
          onClear={handleClear}
          onToggle={handleToggle}
        />

        <OverlayPositioner
          isKeyboardDismissDisabled={opts.isKeyboardDismissDisabled}
          isOpen={isOpen}
          layer="popover"
          maxHeight={420}
          padding="none"
          placement={opts.placement}
          shouldCloseOnInteractOutside={opts.isDismissable ? undefined : keepOpen}
          triggerRef={triggerRef}
          onOpenChange={setOpen}
          {...slotProps?.popover}
          className={cn(styles.popover(), classNames?.popover, slotProps?.popover?.className)}
        >
          <TimePickerPanel
            activeTime={activeTime}
            hourCycle={opts.hourCycle}
            maxTime={maxTime}
            minTime={minTime}
            minuteStep={minuteStep}
            presets={presets}
            selectedTime={selectedTime}
            showNowButton={opts.showNowButton}
            showPresets={showPresets}
            showSeconds={opts.showSeconds}
            styles={styles}
            onDone={handleDone}
            onNow={handleNow}
            onSelect={commitValue}
          />
        </OverlayPositioner>

        <TimePickerMeta
          classNames={classNames}
          description={description}
          descriptionId={descriptionId}
          errorId={errorId}
          errorMessage={errorMessage}
          isInvalid={opts.isInvalid}
          slotProps={slotProps}
          styles={styles}
        />
      </div>
    );
  },
);

TimePicker.displayName = 'IdeasUI.TimePicker';
