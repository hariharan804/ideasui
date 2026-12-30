import type { RangeCalendarClassNames, RangeCalendarSlotProps } from './range-calendar.types';
import type { RangeCalendarReturnType } from '@ideasui/theme/recipes';
import type { ReactElement } from 'react';

import { cn } from '@ideasui/utils';

import { getMonthGridColsClass } from './range-calendar-utils';

const PREV_ICON = (
  <svg
    aria-hidden="true"
    className="size-4 rtl:rotate-180"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path d="m15 18-6-6 6-6" />
  </svg>
);

const NEXT_ICON = (
  <svg
    aria-hidden="true"
    className="size-4 rtl:rotate-180"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={2}
    viewBox="0 0 24 24"
  >
    <path d="m9 18 6-6-6-6" />
  </svg>
);

export function RangeCalendarHeader({
  titles,
  visibleMonths,
  styles,
  classNames,
  slotProps,
  onPrev,
  onNext,
}: Readonly<{
  readonly titles: readonly { readonly id: string; readonly label: string }[];
  readonly visibleMonths: 1 | 2 | 3;
  readonly styles: RangeCalendarReturnType;
  readonly classNames?: RangeCalendarClassNames;
  readonly slotProps?: RangeCalendarSlotProps;
  readonly onPrev: () => void;
  readonly onNext: () => void;
}>): ReactElement {
  const navBtnClass = cn(
    styles.navButton(),
    classNames?.navButton,
    slotProps?.navButton?.className,
  );
  const colsClass = getMonthGridColsClass(visibleMonths);

  return (
    <div
      data-slot="range-calendar-header"
      {...slotProps?.header}
      className={cn(styles.header(), classNames?.header, slotProps?.header?.className)}
    >
      <button
        aria-label="Previous month"
        type="button"
        {...slotProps?.navButton}
        className={navBtnClass}
        onClick={onPrev}
      >
        {PREV_ICON}
      </button>

      <div className={cn(styles.titles(), colsClass, classNames?.titles)}>
        {titles.map((title, idx) => (
          <span
            key={title.id}
            className={cn(styles.title(), idx > 0 ? 'max-sm:hidden' : undefined, classNames?.title)}
          >
            {title.label}
          </span>
        ))}
      </div>

      <button
        aria-label="Next month"
        type="button"
        {...slotProps?.navButton}
        className={navBtnClass}
        onClick={onNext}
      >
        {NEXT_ICON}
      </button>
    </div>
  );
}
