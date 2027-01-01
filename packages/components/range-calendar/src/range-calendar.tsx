import type { CalendarDate } from '@ideasui/date-core';
import type { RangeCalendarProps } from './range-calendar.types';
import type { ReactElement } from 'react';

import { forwardRef, memo, useCallback, useEffect, useMemo, useRef } from 'react';
import { toISODate } from '@ideasui/date-core';
import { rangeCalendar as rangeCalendarRecipeFn } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { RangeCalendarHeader } from './range-calendar-header';
import { RangeCalendarMonth } from './range-calendar-month';
import { formatRangeStatus, getMonthGridColsClass } from './range-calendar-utils';
import { resolveRangeCalendarOptions, useRangeCalendar } from './use-range-calendar';

function resolveRangeTabStopKey(
  months: readonly {
    readonly weeks: readonly (readonly {
      readonly key: string;
      readonly isDisabled: boolean;
      readonly isCurrentMonth: boolean;
    }[])[];
  }[],
  focusedKey: string | undefined,
): string | undefined {
  const enabled = months.flatMap((month) => month.weeks.flat()).filter((cell) => !cell.isDisabled);
  const focused = focusedKey ? enabled.find((cell) => cell.key === focusedKey) : undefined;

  return focused?.key ?? enabled.find((cell) => cell.isCurrentMonth)?.key;
}

const RangeCalendarInner = forwardRef<HTMLDivElement, RangeCalendarProps>(
  (props, ref): ReactElement => {
    const opts = resolveRangeCalendarOptions(props);
    const ctrl = useRangeCalendar(props, opts);
    const rootRef = useRef<HTMLDivElement | null>(null);
    const keyboardNavRef = useRef(false);
    const focusedKey = toISODate(ctrl.focusedDate) ?? undefined;
    const tabStopKey = useMemo(
      () => resolveRangeTabStopKey(ctrl.months, focusedKey),
      [ctrl.months, focusedKey],
    );
    const setRefs = useCallback(
      (node: HTMLDivElement | null) => {
        rootRef.current = node;
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref],
    );
    const handleFocusDay = useCallback(
      (date: CalendarDate) => {
        keyboardNavRef.current = true;
        ctrl.handleFocusDay(date);
      },
      [ctrl],
    );

    useEffect(() => {
      if (!keyboardNavRef.current || !focusedKey) {
        return;
      }
      keyboardNavRef.current = false;
      const target = rootRef.current?.querySelector<HTMLButtonElement>(
        `[data-slot="range-calendar-cell"][aria-label="${focusedKey}"]`,
      );

      target?.focus();
    }, [focusedKey]);
    const styles = useMemo(
      () =>
        rangeCalendarRecipeFn({
          variant: opts.variant,
          size: opts.size,
          fullWidth: opts.fullWidth,
        }),
      [opts.variant, opts.size, opts.fullWidth],
    );
    const statusText = useMemo(
      () => formatRangeStatus(ctrl.value, ctrl.anchorDate, opts.locale),
      [ctrl.value, ctrl.anchorDate, opts.locale],
    );
    const colsClass = getMonthGridColsClass(opts.visibleMonths);

    return (
      <fieldset
        ref={setRefs as React.Ref<HTMLFieldSetElement>}
        aria-label={opts.ariaLabel}
        data-disabled={opts.isDisabled || undefined}
        data-slot="range-calendar"
        {...(props.slotProps?.base as object)}
        className={cn(
          'm-0 border-0 p-0',
          styles.base(),
          props.classNames?.base,
          props.slotProps?.base?.className,
          props.className,
        )}
      >
        <RangeCalendarHeader
          classNames={props.classNames}
          slotProps={props.slotProps}
          styles={styles}
          titles={ctrl.titles}
          visibleMonths={opts.visibleMonths}
          onNext={ctrl.handleNext}
          onPrev={ctrl.handlePrev}
        />

        <div
          data-slot="range-calendar-months"
          {...props.slotProps?.months}
          className={cn(
            styles.months(),
            colsClass,
            props.classNames?.months,
            props.slotProps?.months?.className,
          )}
          onMouseLeave={ctrl.handleClearHover}
        >
          {ctrl.months.map((month, idx) => (
            <RangeCalendarMonth
              key={month.id}
              bounds={ctrl.bounds}
              classNames={props.classNames}
              firstDayOfWeek={props.firstDayOfWeek}
              locale={opts.locale}
              month={month}
              renderDay={props.renderDay}
              showMonthTitle={idx > 0}
              showOutsideDays={opts.showOutsideDays}
              slotProps={props.slotProps}
              styles={styles}
              tabStopKey={tabStopKey}
              onFocusDay={handleFocusDay}
              onHoverDay={ctrl.handleHoverDay}
              onSelectDay={ctrl.handleSelectDay}
            />
          ))}
        </div>

        {opts.showFooter ? (
          <div
            data-slot="range-calendar-footer"
            {...props.slotProps?.footer}
            className={cn(
              styles.footer(),
              props.classNames?.footer,
              props.slotProps?.footer?.className,
            )}
          >
            <span
              aria-live="polite"
              className={cn(styles.status(), props.classNames?.status)}
              role="status"
            >
              {statusText}
            </span>
            {(ctrl.value || ctrl.anchorDate) && !opts.isReadOnly ? (
              <button
                type="button"
                {...props.slotProps?.clearButton}
                className={cn(
                  styles.clearButton(),
                  props.classNames?.clearButton,
                  props.slotProps?.clearButton?.className,
                )}
                onClick={ctrl.handleClear}
              >
                Clear
              </button>
            ) : null}
          </div>
        ) : null}
      </fieldset>
    );
  },
);

RangeCalendarInner.displayName = 'IdeasUI.RangeCalendar';

export const RangeCalendar = memo(RangeCalendarInner);
RangeCalendar.displayName = 'IdeasUI.RangeCalendar';
