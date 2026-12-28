import type { DatePickerProps } from './date-picker.types';
import type { CalendarDate } from '@ideasui/date-core';
import type { datePicker as datePickerRecipe } from '@ideasui/theme/recipes';
import type { ReactElement } from 'react';

import { forwardRef, useCallback, useId, useMemo, useRef, useState } from 'react';
import {
  coerceToCalendarDate,
  getDefaultPresets,
  getLocalTimeZone,
  parseFlexibleDateInput,
  toISODate,
  today,
  useCalendarNavigation,
  useDateSelection,
} from '@ideasui/date-core';
import { OverlayPositioner } from '@ideasui/overlay';
import { datePicker as datePickerRecipeFn } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { DatePickerCalendarPanel } from './date-picker-calendar-panel';
import {
  DatePickerLabelSlot,
  DatePickerMeta,
  DatePickerPresetsList,
  DatePickerTrigger,
} from './date-picker-slots';
import {
  formatDatePickerValue,
  getDefaultPlaceholder,
  getInitialViewForMode,
  getNextViewForMode,
} from './date-picker-utils';

function buildDescribedBy(
  description: DatePickerProps['description'],
  descriptionId: string,
  isInvalid: boolean,
  errorMessage: DatePickerProps['errorMessage'],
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

const keepOpen = (): boolean => false;

interface DatePickerResolvedOptions {
  readonly pickerMode: NonNullable<DatePickerProps['pickerMode']>;
  readonly placeholder: string;
  readonly variant: NonNullable<DatePickerProps['variant']>;
  readonly size: NonNullable<DatePickerProps['size']>;
  readonly fullWidth: boolean;
  readonly iconPosition: NonNullable<DatePickerProps['iconPosition']>;
  readonly locale: string;
  readonly firstDayOfWeek: DatePickerProps['firstDayOfWeek'];
  readonly fixedWeeks: boolean;
  readonly showPresets: boolean;
  readonly showTodayButton: boolean;
  readonly isClearable: boolean;
  readonly shouldCloseOnSelect: boolean;
  readonly placement: NonNullable<DatePickerProps['placement']>;
  readonly isDismissable: boolean;
  readonly isKeyboardDismissDisabled: boolean;
  readonly isRequired: boolean;
  readonly isDisabled: boolean;
  readonly isReadOnly: boolean;
  readonly isInvalid: boolean;
}

function resolveDatePickerOptions(props: Readonly<DatePickerProps>): DatePickerResolvedOptions {
  const pickerMode = props.pickerMode ?? 'date';

  return {
    pickerMode,
    placeholder: props.placeholder ?? getDefaultPlaceholder(pickerMode),
    variant: props.variant ?? 'outline',
    size: props.size ?? 'md',
    fullWidth: props.fullWidth ?? true,
    iconPosition: props.iconPosition ?? 'end',
    locale: props.locale ?? 'en-US',
    firstDayOfWeek: props.firstDayOfWeek,
    fixedWeeks: props.fixedWeeks ?? true,
    showPresets: props.showPresets ?? false,
    showTodayButton: props.showTodayButton ?? true,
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

/**
 * Mounted ONLY while the popover is open (via React Aria `Popover`), so closed
 * pickers perform zero calendar matrix, weekday, month, or decade allocations.
 */
function DatePickerPopoverContent({
  selectedDate,
  opts,
  props,
  styles,
  onSelectDate,
  onClose,
}: Readonly<{
  readonly selectedDate: CalendarDate | null;
  readonly opts: DatePickerResolvedOptions;
  readonly props: Readonly<DatePickerProps>;
  readonly styles: ReturnType<typeof datePickerRecipe>;
  readonly onSelectDate: (date: CalendarDate) => void;
  readonly onClose: () => void;
}>): ReactElement {
  const nav = useCalendarNavigation({
    defaultFocusedDate: selectedDate ?? undefined,
    defaultView: getInitialViewForMode(opts.pickerMode),
    locale: opts.locale,
    firstDayOfWeek: opts.firstDayOfWeek,
    fixedWeeks: opts.fixedWeeks,
    minValue: props.minValue,
    maxValue: props.maxValue,
    isDateUnavailable: props.isDateUnavailable,
    unavailableRanges: props.unavailableRanges,
  });

  const resolvedPresets = useMemo(
    () =>
      props.presets ?? (opts.showPresets && opts.pickerMode === 'date' ? getDefaultPresets() : []),
    [props.presets, opts.showPresets, opts.pickerMode],
  );

  const handleSelect = useCallback(
    (date: CalendarDate) => {
      onSelectDate(date);
      nav.setFocusedDate(date);
      if (opts.shouldCloseOnSelect) {
        onClose();
      }
    },
    [onSelectDate, nav, opts.shouldCloseOnSelect, onClose],
  );

  const handleStep = useCallback(
    (direction: -1 | 1) => {
      if (nav.view === 'day') {
        if (direction < 0) {
          nav.goToPreviousMonth();
        } else {
          nav.goToNextMonth();
        }
      } else if (nav.view === 'month') {
        if (direction < 0) {
          nav.goToPreviousYear();
        } else {
          nav.goToNextYear();
        }
      } else {
        nav.setFocusedDate(nav.focusedDate.add({ years: direction * 10 }));
      }
    },
    [nav],
  );

  const handlePrev = useCallback(() => handleStep(-1), [handleStep]);
  const handleNext = useCallback(() => handleStep(1), [handleStep]);
  const handleToday = useCallback(() => {
    nav.setView('day');
    handleSelect(today(getLocalTimeZone()));
  }, [nav, handleSelect]);
  const handleToggleView = useCallback(() => {
    nav.setView(getNextViewForMode(nav.view, opts.pickerMode));
  }, [nav, opts.pickerMode]);
  const handleSelectDayNumber = useCallback(
    (day: number) => {
      const base = selectedDate ?? nav.focusedDate;

      // Use a 31-day anchor month when picking day-only so 29/30/31 never clamp to Feb 28.
      handleSelect(base.set({ month: 1, day }));
    },
    [selectedDate, nav.focusedDate, handleSelect],
  );
  const handleSelectMonth = useCallback(
    (month: number) => {
      const next = nav.focusedDate.set({ month, day: 1 });

      if (opts.pickerMode === 'month' || opts.pickerMode === 'month-year') {
        handleSelect(next);

        return;
      }
      nav.setFocusedDate(next);
      nav.setView('day');
    },
    [nav, opts.pickerMode, handleSelect],
  );
  const handleSelectYear = useCallback(
    (year: number) => {
      const next = nav.focusedDate.set({ year });

      if (opts.pickerMode === 'year') {
        handleSelect(next.set({ month: selectedDate?.month ?? 1, day: selectedDate?.day ?? 1 }));

        return;
      }
      nav.setFocusedDate(next);
      nav.setView('month');
    },
    [nav, opts.pickerMode, selectedDate, handleSelect],
  );

  return (
    <>
      <DatePickerPresetsList
        buttonClassName={props.classNames?.presetButton}
        className={props.classNames?.presets}
        presets={resolvedPresets}
        selectedDate={selectedDate}
        slotProps={props.slotProps?.presets}
        styles={styles}
        onSelect={handleSelect}
      />
      <DatePickerCalendarPanel
        calendarSlotProps={props.slotProps?.calendar}
        classNames={props.classNames}
        focusedDate={nav.focusedDate}
        footerSlotProps={props.slotProps?.footer}
        getDayTooltip={props.getDayTooltip}
        monthLabel={nav.monthLabel}
        months={nav.months}
        pickerMode={opts.pickerMode}
        renderDay={props.renderDay}
        selectedDate={selectedDate}
        showTodayButton={opts.showTodayButton}
        styles={styles}
        view={nav.view}
        weekdays={nav.weekdays}
        weeks={nav.weeks}
        years={nav.years}
        onNext={handleNext}
        onPrev={handlePrev}
        onSelectDay={handleSelect}
        onSelectDayNumber={handleSelectDayNumber}
        onSelectMonth={handleSelectMonth}
        onSelectYear={handleSelectYear}
        onToday={handleToday}
        onToggleView={handleToggleView}
      />
    </>
  );
}

interface DatePickerState {
  readonly isOpen: boolean;
  readonly setOpen: (next: boolean) => void;
  readonly selection: ReturnType<typeof useDateSelection>;
  readonly handleToggleOpen: () => void;
  readonly handleClose: () => void;
}

function useDatePickerState(
  props: Readonly<DatePickerProps>,
  opts: DatePickerResolvedOptions,
): DatePickerState {
  const {
    value: controlledValue,
    defaultValue,
    onChange,
    isOpen: controlledOpen,
    defaultOpen = false,
    onOpenChange,
    minValue,
    maxValue,
    isDateUnavailable,
    unavailableRanges,
  } = props;
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = controlledOpen ?? internalOpen;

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

  const coercedValue = useMemo(
    () => (controlledValue === undefined ? undefined : coerceToCalendarDate(controlledValue)),
    [controlledValue],
  );
  const coercedDefault = useMemo(() => coerceToCalendarDate(defaultValue), [defaultValue]);

  const selection = useDateSelection({
    value: coercedValue,
    defaultValue: coercedDefault,
    onChange,
    minValue,
    maxValue,
    isDateUnavailable,
    unavailableRanges,
    isDisabled: opts.isDisabled,
    isReadOnly: opts.isReadOnly,
  });

  const handleToggleOpen = useCallback(() => setOpen(!isOpen), [isOpen, setOpen]);
  const handleClose = useCallback(() => setOpen(false), [setOpen]);

  return { isOpen, setOpen, selection, handleToggleOpen, handleClose };
}

export const DatePicker = forwardRef<HTMLDivElement, DatePickerProps>(
  (props, ref): ReactElement => {
    const opts = resolveDatePickerOptions(props);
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
    const triggerId = id ?? `ideasui-date-picker-${autoId}`;
    const descriptionId = `${triggerId}-description`;
    const errorId = `${triggerId}-error`;
    const triggerRef = useRef<HTMLButtonElement>(null);

    const { isOpen, setOpen, selection, handleToggleOpen, handleClose } = useDatePickerState(
      props,
      opts,
    );
    const styles = useMemo(
      () =>
        datePickerRecipeFn({
          variant: opts.variant,
          size: opts.size,
          fullWidth: opts.fullWidth,
        }),
      [opts.variant, opts.size, opts.fullWidth],
    );
    const displayValue = useMemo(
      () => formatDatePickerValue(selection.value, opts.locale, opts.pickerMode, formatOptions),
      [selection.value, opts.locale, opts.pickerMode, formatOptions],
    );
    const describedBy = buildDescribedBy(
      description,
      descriptionId,
      opts.isInvalid,
      errorMessage,
      errorId,
    );
    const canClear =
      opts.isClearable && Boolean(selection.value) && !opts.isDisabled && !opts.isReadOnly;
    const handleCommitText = useCallback(
      (raw: string) => {
        if (opts.isDisabled || opts.isReadOnly) {
          return;
        }
        const trimmed = raw.trim();

        if (!trimmed) {
          if (opts.isClearable) {
            selection.clear();
          }

          return;
        }
        const parsed = parseFlexibleDateInput(trimmed);

        if (parsed) {
          selection.selectDate(parsed);
        }
      },
      [opts.isDisabled, opts.isReadOnly, opts.isClearable, selection],
    );

    return (
      <div
        ref={ref}
        className={cn(styles.base(), classNames?.base, className)}
        data-disabled={opts.isDisabled || undefined}
        data-invalid={opts.isInvalid || undefined}
        data-open={isOpen || undefined}
        data-slot="date-picker"
      >
        <DatePickerLabelSlot
          classNames={classNames}
          isRequired={opts.isRequired}
          label={label}
          labelSlotProps={slotProps?.label}
          styles={styles}
          triggerId={triggerId}
        />

        {name ? <input name={name} type="hidden" value={toISODate(selection.value) ?? ''} /> : null}

        <DatePickerTrigger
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
          onClear={selection.clear}
          onCommitText={handleCommitText}
          onToggleOpen={handleToggleOpen}
        />

        <OverlayPositioner
          isKeyboardDismissDisabled={opts.isKeyboardDismissDisabled}
          isOpen={isOpen}
          layer="popover"
          maxHeight={520}
          padding="none"
          placement={opts.placement}
          shouldCloseOnInteractOutside={opts.isDismissable ? undefined : keepOpen}
          triggerRef={triggerRef}
          onOpenChange={setOpen}
          {...slotProps?.popover}
          className={cn(styles.popover(), classNames?.popover, slotProps?.popover?.className)}
        >
          <DatePickerPopoverContent
            opts={opts}
            props={props}
            selectedDate={selection.value}
            styles={styles}
            onClose={handleClose}
            onSelectDate={selection.selectDate}
          />
        </OverlayPositioner>

        <DatePickerMeta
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

DatePicker.displayName = 'IdeasUI.DatePicker';
