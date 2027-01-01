import type { CalendarClassNames, CalendarSlotProps, CalendarViewMode } from './calendar.types';
import type { calendar as calendarRecipe } from '@ideasui/theme/recipes';
import type { ReactElement } from 'react';

import { cn } from '@ideasui/utils';

import { CHEVRON_LEFT_ICON, CHEVRON_RIGHT_ICON } from './calendar-icons';

interface CalendarHeaderProps {
  readonly view: CalendarViewMode;
  readonly label: string;
  readonly showViewSwitcher: boolean;
  readonly styles: ReturnType<typeof calendarRecipe>;
  readonly classNames?: CalendarClassNames;
  readonly slotProps?: CalendarSlotProps;
  readonly onPrev: () => void;
  readonly onNext: () => void;
  readonly onToggleView: () => void;
  readonly onViewChange: (view: CalendarViewMode) => void;
}

export function CalendarHeader({
  view,
  label,
  showViewSwitcher,
  styles,
  classNames,
  slotProps,
  onPrev,
  onNext,
  onToggleView,
  onViewChange,
}: Readonly<CalendarHeaderProps>): ReactElement {
  const prevLabel = view === 'week' ? 'Previous week' : 'Previous';
  const nextLabel = view === 'week' ? 'Next week' : 'Next';

  return (
    <div className="flex flex-col gap-2">
      <div
        data-slot="calendar-header"
        {...slotProps?.header}
        className={cn(styles.header(), classNames?.header, slotProps?.header?.className)}
      >
        <button
          aria-label={prevLabel}
          data-slot="calendar-nav-button"
          type="button"
          {...slotProps?.navButton}
          className={cn(styles.navButton(), classNames?.navButton, slotProps?.navButton?.className)}
          onClick={onPrev}
        >
          {CHEVRON_LEFT_ICON}
        </button>

        <button
          data-slot="calendar-title"
          type="button"
          {...slotProps?.title}
          className={cn(styles.title(), classNames?.title, slotProps?.title?.className)}
          onClick={onToggleView}
        >
          {label}
        </button>

        <button
          aria-label={nextLabel}
          data-slot="calendar-nav-button"
          type="button"
          {...slotProps?.navButton}
          className={cn(styles.navButton(), classNames?.navButton, slotProps?.navButton?.className)}
          onClick={onNext}
        >
          {CHEVRON_RIGHT_ICON}
        </button>
      </div>

      {showViewSwitcher && (view === 'month' || view === 'week') ? (
        <fieldset aria-label="Calendar view" className="m-0 flex justify-center border-0 p-0">
          <div className={styles.viewTabs()}>
            {(['month', 'week'] as const).map((mode) => (
              <button
                key={mode}
                aria-pressed={view === mode}
                className={styles.viewTab()}
                data-active={view === mode || undefined}
                type="button"
                onClick={() => onViewChange(mode)}
              >
                {mode === 'month' ? 'Month' : 'Week'}
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}
    </div>
  );
}
