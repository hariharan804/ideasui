import type { TimePickerProps, TimeValue } from './time-picker.types';
import type { ReactElement } from 'react';

import { forwardRef, useCallback, useId, useMemo, useRef, useState } from 'react';
import { OverlayPositioner } from '@ideasui/overlay';
import { timePicker as timePickerRecipeFn } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { TimePickerPanel } from './time-picker-panel';
import { TimePickerLabelSlot, TimePickerMeta, TimePickerTrigger } from './time-picker-slots';
import {
  formatTimeDisplay,
  formatTimeISO,
  isTimeDisabled,
  parseTimeInput,
} from './time-picker-utils';

const DEFAULT_ACTIVE_TIME: TimeValue = { hour: 9, minute: 0, second: 0 };
const keepOpen = (): boolean => false;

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
    pickerMode = 'time',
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
    const isHourOnly = pickerMode === 'hour';
    const next: TimeValue = {
      hour: now.getHours(),
      minute: isHourOnly ? 0 : now.getMinutes(),
      second: !isHourOnly && showSeconds ? now.getSeconds() : 0,
    };

    if (!isTimeDisabled(next, minTime, maxTime)) {
      commitValue(next);
    }
    setOpen(false);
  }, [pickerMode, showSeconds, minTime, maxTime, commitValue, setOpen]);

  return { isOpen, setOpen, selectedTime, minTime, maxTime, commitValue, handleNow };
}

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
  readonly pickerMode: NonNullable<TimePickerProps['pickerMode']>;
  readonly placeholder: string;
  readonly hourCycle: NonNullable<TimePickerProps['hourCycle']>;
  readonly showSeconds: boolean;
  readonly showNowButton: boolean;
  readonly isClearable: boolean;
  readonly variant: NonNullable<TimePickerProps['variant']>;
  readonly size: NonNullable<TimePickerProps['size']>;
  readonly fullWidth: boolean;
  readonly iconPosition: NonNullable<TimePickerProps['iconPosition']>;
  readonly placement: NonNullable<TimePickerProps['placement']>;
  readonly isDismissable: boolean;
  readonly isKeyboardDismissDisabled: boolean;
  readonly isRequired: boolean;
  readonly isDisabled: boolean;
  readonly isReadOnly: boolean;
  readonly isInvalid: boolean;
}

function resolveTimePickerOptions(props: Readonly<TimePickerProps>): TimePickerResolvedOptions {
  const pickerMode = props.pickerMode ?? 'time';

  return {
    pickerMode,
    placeholder: props.placeholder ?? (pickerMode === 'hour' ? 'Select hour' : 'Select time'),
    hourCycle: props.hourCycle ?? 12,
    showSeconds: pickerMode === 'hour' ? false : (props.showSeconds ?? false),
    showNowButton: props.showNowButton ?? true,
    isClearable: props.isClearable ?? true,
    variant: props.variant ?? 'outline',
    size: props.size ?? 'md',
    fullWidth: props.fullWidth ?? true,
    iconPosition: props.iconPosition ?? 'end',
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
      icon,
      clearIcon,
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
      () =>
        timePickerRecipeFn({
          variant: opts.variant,
          size: opts.size,
          fullWidth: opts.fullWidth,
        }),
      [opts.variant, opts.size, opts.fullWidth],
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
          clearIcon={clearIcon}
          describedBy={describedBy}
          displayValue={displayValue}
          icon={icon}
          iconPosition={opts.iconPosition}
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
            classNames={classNames}
            footerSlotProps={slotProps?.footer}
            hourCycle={opts.hourCycle}
            maxTime={maxTime}
            minTime={minTime}
            minuteStep={minuteStep}
            pickerMode={opts.pickerMode}
            presets={presets}
            presetsSlotProps={slotProps?.presets}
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
