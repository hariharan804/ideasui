import type { TimeClockPickerProps } from './time-clock-picker.types';
import type { TimeClockPickerReturnType } from '@ideasui/theme/recipes';
import type { TimeClockValue } from '@ideasui/time-clock';
import type { ReactElement } from 'react';

import { forwardRef, memo, useCallback, useId, useMemo, useRef, useState } from 'react';
import { isTimeDisabled, parseFlexibleTimeInput } from '@ideasui/date-core';
import { OverlayPositioner } from '@ideasui/overlay';
import { timeClockPicker as timeClockPickerRecipeFn } from '@ideasui/theme/recipes';
import { formatClockISO, formatClockTime, parseClockTime, TimeClock } from '@ideasui/time-clock';
import { cn } from '@ideasui/utils';

import {
  TimeClockPickerLabelSlot,
  TimeClockPickerMeta,
  TimeClockPickerTrigger,
} from './time-clock-picker-slots';

const keepOpen = (): boolean => false;
const FALLBACK_TIME: TimeClockValue = { hour: 9, minute: 0, second: 0 };

function resolveInitialClockValue(
  committed: TimeClockValue | null,
  rawMinTime: TimeClockPickerProps['minTime'],
  rawMaxTime: TimeClockPickerProps['maxTime'],
): TimeClockValue {
  if (committed) {
    return committed;
  }
  const minTime = parseClockTime(rawMinTime);
  const maxTime = parseClockTime(rawMaxTime);
  const fallbackMins = FALLBACK_TIME.hour * 60 + FALLBACK_TIME.minute;

  if (minTime && fallbackMins < minTime.hour * 60 + minTime.minute) {
    return minTime;
  }
  if (maxTime && fallbackMins > maxTime.hour * 60 + maxTime.minute) {
    return maxTime;
  }

  return FALLBACK_TIME;
}

interface ResolvedOptions {
  readonly placeholder: string;
  readonly variant: NonNullable<TimeClockPickerProps['variant']>;
  readonly size: NonNullable<TimeClockPickerProps['size']>;
  readonly fullWidth: boolean;
  readonly iconPosition: NonNullable<TimeClockPickerProps['iconPosition']>;
  readonly hourCycle: 12 | 24;
  readonly minuteStep: number;
  readonly autoAdvance: boolean;
  readonly showNowButton: boolean;
  readonly showApplyButton: boolean;
  readonly isClearable: boolean;
  readonly shouldCloseOnSelect: boolean;
  readonly placement: NonNullable<TimeClockPickerProps['placement']>;
  readonly isDismissable: boolean;
  readonly isKeyboardDismissDisabled: boolean;
  readonly isRequired: boolean;
  readonly isDisabled: boolean;
  readonly isReadOnly: boolean;
  readonly isInvalid: boolean;
}

function resolveOptions(props: Readonly<TimeClockPickerProps>): ResolvedOptions {
  return {
    placeholder: props.placeholder ?? 'Select time',
    variant: props.variant ?? 'outline',
    size: props.size ?? 'md',
    fullWidth: props.fullWidth ?? true,
    iconPosition: props.iconPosition ?? 'end',
    hourCycle: props.hourCycle ?? 12,
    minuteStep: props.minuteStep ?? 5,
    autoAdvance: props.autoAdvance ?? true,
    showNowButton: props.showNowButton ?? false,
    showApplyButton: props.showApplyButton ?? false,
    isClearable: props.isClearable ?? true,
    shouldCloseOnSelect: props.shouldCloseOnSelect ?? true,
    placement: props.placement ?? 'bottom start',
    isDismissable: props.isDismissable ?? true,
    isKeyboardDismissDisabled: props.isKeyboardDismissDisabled ?? false,
    isRequired: props.isRequired ?? false,
    isDisabled: props.isDisabled ?? false,
    isReadOnly: props.isReadOnly ?? false,
    isInvalid: props.isInvalid ?? false,
  };
}

function buildDescribedBy(
  description: TimeClockPickerProps['description'],
  descriptionId: string,
  isInvalid: boolean,
  errorMessage: TimeClockPickerProps['errorMessage'],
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

/** Mounted ONLY while the popover is open (zero closed-popover work). */
function TimeClockPopoverContent({
  committedValue,
  opts,
  props,
  styles,
  onCommit,
  onClose,
}: Readonly<{
  readonly committedValue: TimeClockValue | null;
  readonly opts: ResolvedOptions;
  readonly props: Readonly<TimeClockPickerProps>;
  readonly styles: TimeClockPickerReturnType;
  readonly onCommit: (next: TimeClockValue | null) => void;
  readonly onClose: () => void;
}>): ReactElement {
  const initialClock = useMemo(
    () => resolveInitialClockValue(committedValue, props.minTime, props.maxTime),
    [committedValue, props.minTime, props.maxTime],
  );
  const [draft, setDraft] = useState<TimeClockValue>(initialClock);
  const activeValue = opts.showApplyButton ? draft : initialClock;

  const handleChange = useCallback(
    (next: TimeClockValue) => {
      if (opts.showApplyButton) {
        setDraft(next);

        return;
      }
      onCommit(next);
    },
    [opts.showApplyButton, onCommit],
  );
  const handleComplete = useCallback(
    (next: TimeClockValue) => {
      if (opts.showApplyButton) {
        setDraft(next);

        return;
      }
      onCommit(next);
      if (opts.shouldCloseOnSelect) {
        onClose();
      }
    },
    [opts.showApplyButton, opts.shouldCloseOnSelect, onCommit, onClose],
  );
  const handleApply = useCallback(() => {
    onCommit(draft);
    onClose();
  }, [draft, onCommit, onClose]);

  return (
    <>
      <div className={cn(styles.clockWrap(), props.classNames?.clockWrap)}>
        <TimeClock
          autoAdvance={opts.autoAdvance}
          hourCycle={opts.hourCycle}
          isDisabled={opts.isDisabled}
          isReadOnly={opts.isReadOnly}
          maxTime={props.maxTime}
          minTime={props.minTime}
          minuteStep={opts.minuteStep}
          showNowButton={opts.showNowButton}
          size={opts.size}
          value={activeValue}
          variant="flat"
          onChange={handleChange}
          onComplete={handleComplete}
        />
      </div>

      {opts.showApplyButton ? (
        <div
          data-slot="time-clock-picker-footer"
          {...props.slotProps?.footer}
          className={cn(
            styles.footer(),
            props.classNames?.footer,
            props.slotProps?.footer?.className,
          )}
        >
          <div className={styles.footerActions()}>
            <button
              type="button"
              {...props.slotProps?.cancelButton}
              className={cn(
                styles.cancelButton(),
                props.classNames?.cancelButton,
                props.slotProps?.cancelButton?.className,
              )}
              onClick={onClose}
            >
              {props.cancelLabel ?? 'Cancel'}
            </button>
            <button
              type="button"
              {...props.slotProps?.applyButton}
              className={cn(
                styles.applyButton(),
                props.classNames?.applyButton,
                props.slotProps?.applyButton?.className,
              )}
              onClick={handleApply}
            >
              {props.applyLabel ?? 'OK'}
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

interface PickerState {
  readonly isOpen: boolean;
  readonly value: TimeClockValue | null;
  readonly setOpen: (next: boolean) => void;
  readonly commit: (next: TimeClockValue | null) => void;
  readonly handleToggleOpen: () => void;
  readonly handleClose: () => void;
  readonly handleClear: () => void;
}

function useTimeClockPickerState(
  props: Readonly<TimeClockPickerProps>,
  opts: ResolvedOptions,
): PickerState {
  const {
    value: controlledValue,
    defaultValue = null,
    onChange,
    isOpen: controlledOpen,
    defaultOpen = false,
    onOpenChange,
  } = props;
  const parsedDefault = useMemo(() => parseClockTime(defaultValue), [defaultValue]);
  const parsedControlled = useMemo(
    () => (controlledValue === undefined ? undefined : parseClockTime(controlledValue)),
    [controlledValue],
  );
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [internalValue, setInternalValue] = useState<TimeClockValue | null>(parsedDefault);
  const isOpen = controlledOpen ?? internalOpen;
  const value = parsedControlled === undefined ? internalValue : parsedControlled;

  const setOpen = useCallback(
    (next: boolean) => {
      if (opts.isDisabled || opts.isReadOnly) {
        return;
      }
      if (controlledOpen === undefined) {
        setInternalOpen(next);
      }
      onOpenChange?.(next);
    },
    [controlledOpen, opts.isDisabled, opts.isReadOnly, onOpenChange],
  );
  const commit = useCallback(
    (next: TimeClockValue | null) => {
      if (controlledValue === undefined) {
        setInternalValue(next);
      }
      onChange?.(next);
    },
    [controlledValue, onChange],
  );
  const handleToggleOpen = useCallback(() => setOpen(!isOpen), [isOpen, setOpen]);
  const handleClose = useCallback(() => setOpen(false), [setOpen]);
  const handleClear = useCallback(() => {
    if (!opts.isDisabled && !opts.isReadOnly) {
      commit(null);
    }
  }, [opts.isDisabled, opts.isReadOnly, commit]);

  return { isOpen, value, setOpen, commit, handleToggleOpen, handleClose, handleClear };
}

const TimeClockPickerInner = forwardRef<HTMLDivElement, TimeClockPickerProps>(
  (props, ref): ReactElement => {
    const opts = resolveOptions(props);
    const {
      id,
      name,
      label,
      description,
      errorMessage,
      icon,
      clearIcon,
      allowInput,
      minTime: rawMinTime,
      maxTime: rawMaxTime,
      'aria-label': ariaLabel,
      classNames,
      slotProps,
      className,
    } = props;

    const autoId = useId();
    const triggerId = id ?? `ideasui-time-clock-picker-${autoId}`;
    const descriptionId = `${triggerId}-description`;
    const errorId = `${triggerId}-error`;
    const triggerRef = useRef<HTMLButtonElement>(null);
    const { isOpen, value, setOpen, commit, handleToggleOpen, handleClose, handleClear } =
      useTimeClockPickerState(props, opts);
    const styles = useMemo(
      () =>
        timeClockPickerRecipeFn({
          variant: opts.variant,
          size: opts.size,
          fullWidth: opts.fullWidth,
        }),
      [opts.variant, opts.size, opts.fullWidth],
    );
    const displayValue = useMemo(
      () => (value ? formatClockTime(value, opts.hourCycle) : null),
      [value, opts.hourCycle],
    );
    const describedBy = buildDescribedBy(
      description,
      descriptionId,
      opts.isInvalid,
      errorMessage,
      errorId,
    );
    const canClear = opts.isClearable && Boolean(value) && !opts.isDisabled && !opts.isReadOnly;
    const handleCommitText = useCallback(
      (raw: string) => {
        if (opts.isDisabled || opts.isReadOnly) {
          return;
        }
        const trimmed = raw.trim();

        if (!trimmed) {
          if (opts.isClearable) {
            commit(null);
          }

          return;
        }
        const parsed = parseFlexibleTimeInput(trimmed);
        const minTime = parseClockTime(rawMinTime);
        const maxTime = parseClockTime(rawMaxTime);

        if (parsed && !isTimeDisabled(parsed, minTime, maxTime)) {
          commit(parsed);
        }
      },
      [opts.isDisabled, opts.isReadOnly, opts.isClearable, rawMinTime, rawMaxTime, commit],
    );

    return (
      <div
        ref={ref}
        className={cn(styles.base(), classNames?.base, className)}
        data-disabled={opts.isDisabled || undefined}
        data-invalid={opts.isInvalid || undefined}
        data-open={isOpen || undefined}
        data-slot="time-clock-picker"
      >
        <TimeClockPickerLabelSlot
          classNames={classNames}
          isRequired={opts.isRequired}
          label={label}
          labelSlotProps={slotProps?.label}
          styles={styles}
          triggerId={triggerId}
        />

        {name ? (
          <input name={name} type="hidden" value={value ? formatClockISO(value) : ''} />
        ) : null}

        <TimeClockPickerTrigger
          allowInput={allowInput}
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
          isReadOnly={opts.isReadOnly}
          placeholder={opts.placeholder}
          slotProps={slotProps}
          styles={styles}
          triggerId={triggerId}
          triggerRef={triggerRef}
          onClear={handleClear}
          onCommitText={handleCommitText}
          onToggleOpen={handleToggleOpen}
        />

        <OverlayPositioner
          isKeyboardDismissDisabled={opts.isKeyboardDismissDisabled}
          isOpen={isOpen}
          layer="popover"
          maxHeight={560}
          padding="none"
          placement={opts.placement}
          shouldCloseOnInteractOutside={opts.isDismissable ? undefined : keepOpen}
          triggerRef={triggerRef}
          onOpenChange={setOpen}
          {...slotProps?.popover}
          className={cn(styles.popover(), classNames?.popover, slotProps?.popover?.className)}
        >
          <TimeClockPopoverContent
            committedValue={value}
            opts={opts}
            props={props}
            styles={styles}
            onClose={handleClose}
            onCommit={commit}
          />
        </OverlayPositioner>

        <TimeClockPickerMeta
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

TimeClockPickerInner.displayName = 'IdeasUI.TimeClockPicker';

export const TimeClockPicker = memo(TimeClockPickerInner);
TimeClockPicker.displayName = 'IdeasUI.TimeClockPicker';
