import type { DateRangePickerProps } from './date-range-picker.types';
import type { DateRange } from '@ideasui/date-core';
import type { DateRangePickerReturnType } from '@ideasui/theme/recipes';
import type { ReactElement } from 'react';

import { forwardRef, memo, useCallback, useId, useMemo, useRef, useState } from 'react';
import {
  formatRange,
  getDefaultRangePresets,
  parseFlexibleRangeInput,
  toISODate,
} from '@ideasui/date-core';
import { OverlayPositioner } from '@ideasui/overlay';
import { RangeCalendar } from '@ideasui/range-calendar';
import { dateRangePicker as dateRangePickerRecipeFn } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { DateRangePickerPresets } from './date-range-picker-presets';
import {
  DateRangePickerLabelSlot,
  DateRangePickerMeta,
  DateRangePickerTrigger,
} from './date-range-picker-slots';

const keepOpen = (): boolean => false;

interface ResolvedOptions {
  readonly placeholder: string;
  readonly variant: NonNullable<DateRangePickerProps['variant']>;
  readonly size: NonNullable<DateRangePickerProps['size']>;
  readonly fullWidth: boolean;
  readonly iconPosition: NonNullable<DateRangePickerProps['iconPosition']>;
  readonly visibleMonths: 1 | 2;
  readonly pageBehavior: NonNullable<DateRangePickerProps['pageBehavior']>;
  readonly locale: string;
  readonly showPresets: boolean;
  readonly showApplyButton: boolean;
  readonly isClearable: boolean;
  readonly shouldCloseOnSelect: boolean;
  readonly placement: NonNullable<DateRangePickerProps['placement']>;
  readonly isDismissable: boolean;
  readonly isKeyboardDismissDisabled: boolean;
  readonly isRequired: boolean;
  readonly isDisabled: boolean;
  readonly isReadOnly: boolean;
  readonly isInvalid: boolean;
}

function resolveOptions(props: Readonly<DateRangePickerProps>): ResolvedOptions {
  return {
    placeholder: props.placeholder ?? 'Select date range',
    variant: props.variant ?? 'outline',
    size: props.size ?? 'md',
    fullWidth: props.fullWidth ?? true,
    iconPosition: props.iconPosition ?? 'end',
    visibleMonths: props.visibleMonths ?? 2,
    pageBehavior: props.pageBehavior ?? 'single',
    locale: props.locale ?? 'en-US',
    showPresets: props.showPresets ?? false,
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
  description: DateRangePickerProps['description'],
  descriptionId: string,
  isInvalid: boolean,
  errorMessage: DateRangePickerProps['errorMessage'],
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

/**
 * Mounted ONLY while the popover is open so closed pickers perform zero
 * RangeCalendar grid or preset allocations.
 */
function DateRangePickerPopoverContent({
  committedValue,
  opts,
  props,
  styles,
  onCommit,
  onClose,
}: Readonly<{
  readonly committedValue: DateRange | null;
  readonly opts: ResolvedOptions;
  readonly props: Readonly<DateRangePickerProps>;
  readonly styles: DateRangePickerReturnType;
  readonly onCommit: (range: DateRange | null) => void;
  readonly onClose: () => void;
}>): ReactElement {
  const [draft, setDraft] = useState<DateRange | null>(committedValue);
  const activeValue = opts.showApplyButton ? draft : committedValue;
  const resolvedPresets = useMemo(
    () => props.presets ?? (opts.showPresets ? getDefaultRangePresets() : []),
    [props.presets, opts.showPresets],
  );
  const summary = useMemo(
    () =>
      activeValue
        ? formatRange(activeValue, opts.locale, props.formatOptions)
        : 'No range selected',
    [activeValue, opts.locale, props.formatOptions],
  );

  const handleSelectRange = useCallback(
    (next: DateRange | null) => {
      if (opts.showApplyButton) {
        setDraft(next);

        return;
      }
      onCommit(next);
      if (next && opts.shouldCloseOnSelect) {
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
      <div className={cn(styles.popoverBody(), props.classNames?.popoverBody)}>
        <DateRangePickerPresets
          buttonClassName={props.classNames?.presetButton}
          className={props.classNames?.presets}
          presets={resolvedPresets}
          selectedRange={activeValue}
          slotProps={props.slotProps?.presets}
          styles={styles}
          onSelect={handleSelectRange}
        />

        <div
          className={cn(styles.calendarWrap(), props.classNames?.calendarWrap)}
          data-slot="date-range-picker-calendar"
        >
          <RangeCalendar
            allowsNonContiguousRanges={props.allowsNonContiguousRanges}
            defaultFocusedDate={props.defaultFocusedDate ?? activeValue?.start}
            firstDayOfWeek={props.firstDayOfWeek}
            isDateUnavailable={props.isDateUnavailable}
            isDisabled={opts.isDisabled}
            isReadOnly={opts.isReadOnly}
            locale={opts.locale}
            maxSpanDays={props.maxSpanDays}
            maxValue={props.maxValue}
            minSpanDays={props.minSpanDays}
            minValue={props.minValue}
            pageBehavior={opts.pageBehavior}
            renderDay={props.renderDay}
            showFooter={!opts.showApplyButton}
            size={opts.size}
            unavailableRanges={props.unavailableRanges}
            value={activeValue}
            variant="flat"
            visibleMonths={opts.visibleMonths}
            onChange={handleSelectRange}
          />
        </div>
      </div>

      {opts.showApplyButton ? (
        <div
          data-slot="date-range-picker-footer"
          {...props.slotProps?.footer}
          className={cn(
            styles.footer(),
            props.classNames?.footer,
            props.slotProps?.footer?.className,
          )}
        >
          <span className={cn(styles.footerSummary(), props.classNames?.footerSummary)}>
            {summary}
          </span>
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
              {props.applyLabel ?? 'Apply'}
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

interface DateRangePickerState {
  readonly isOpen: boolean;
  readonly value: DateRange | null;
  readonly setOpen: (next: boolean) => void;
  readonly commit: (next: DateRange | null) => void;
  readonly handleToggleOpen: () => void;
  readonly handleClose: () => void;
  readonly handleClear: () => void;
}

function useDateRangePickerState(
  props: Readonly<DateRangePickerProps>,
  opts: ResolvedOptions,
): DateRangePickerState {
  const {
    value: controlledValue,
    defaultValue = null,
    onChange,
    isOpen: controlledOpen,
    defaultOpen = false,
    onOpenChange,
  } = props;
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [internalValue, setInternalValue] = useState<DateRange | null>(defaultValue);
  const isOpen = controlledOpen ?? internalOpen;
  const value = controlledValue === undefined ? internalValue : (controlledValue ?? null);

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
    (next: DateRange | null) => {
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
    if (opts.isDisabled || opts.isReadOnly) {
      return;
    }
    commit(null);
  }, [opts.isDisabled, opts.isReadOnly, commit]);

  return { isOpen, value, setOpen, commit, handleToggleOpen, handleClose, handleClear };
}

const DateRangePickerInner = forwardRef<HTMLDivElement, DateRangePickerProps>(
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
      formatOptions,
      allowInput,
      'aria-label': ariaLabel,
      classNames,
      slotProps,
      className,
    } = props;

    const autoId = useId();
    const triggerId = id ?? `ideasui-date-range-picker-${autoId}`;
    const descriptionId = `${triggerId}-description`;
    const errorId = `${triggerId}-error`;
    const triggerRef = useRef<HTMLButtonElement>(null);
    const { isOpen, value, setOpen, commit, handleToggleOpen, handleClose, handleClear } =
      useDateRangePickerState(props, opts);

    const styles = useMemo(
      () =>
        dateRangePickerRecipeFn({
          variant: opts.variant,
          size: opts.size,
          fullWidth: opts.fullWidth,
        }),
      [opts.variant, opts.size, opts.fullWidth],
    );
    const displayValue = useMemo(
      () => (value ? formatRange(value, opts.locale, formatOptions) : null),
      [value, opts.locale, formatOptions],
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
        const parsed = parseFlexibleRangeInput(trimmed);

        if (parsed) {
          commit(parsed);
        }
      },
      [opts.isDisabled, opts.isReadOnly, opts.isClearable, commit],
    );

    return (
      <div
        ref={ref}
        className={cn(styles.base(), classNames?.base, className)}
        data-disabled={opts.isDisabled || undefined}
        data-invalid={opts.isInvalid || undefined}
        data-open={isOpen || undefined}
        data-slot="date-range-picker"
      >
        <DateRangePickerLabelSlot
          classNames={classNames}
          isRequired={opts.isRequired}
          label={label}
          labelSlotProps={slotProps?.label}
          styles={styles}
          triggerId={triggerId}
        />

        {name ? (
          <>
            <input name={`${name}-start`} type="hidden" value={toISODate(value?.start) ?? ''} />
            <input name={`${name}-end`} type="hidden" value={toISODate(value?.end) ?? ''} />
          </>
        ) : null}

        <DateRangePickerTrigger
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
          <DateRangePickerPopoverContent
            committedValue={value}
            opts={opts}
            props={props}
            styles={styles}
            onClose={handleClose}
            onCommit={commit}
          />
        </OverlayPositioner>

        <DateRangePickerMeta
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

DateRangePickerInner.displayName = 'IdeasUI.DateRangePicker';

export const DateRangePicker = memo(DateRangePickerInner);
DateRangePicker.displayName = 'IdeasUI.DateRangePicker';
