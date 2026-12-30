import type { timePicker as timePickerRecipe } from '@ideasui/theme/recipes';
import type { ReactElement } from 'react';

import { memo, useEffect, useRef } from 'react';

export interface TimeOptionItem {
  readonly key: string | number;
  readonly label: string;
  readonly selected: boolean;
  readonly disabled: boolean;
}

export const TimeColumn = memo(function TimeColumn({
  header,
  ariaLabel,
  items,
  styles,
  onPick,
}: Readonly<{
  readonly header: string;
  readonly ariaLabel: string;
  readonly items: readonly TimeOptionItem[];
  readonly styles: ReturnType<typeof timePickerRecipe>;
  readonly onPick: (key: string | number) => void;
}>): ReactElement {
  const listRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef<HTMLButtonElement>(null);
  const hasScrolledOnMount = useRef(false);

  // Center the selected option ONLY once when the popover opens.
  // Never scroll on user clicks — the clicked button is already under the pointer/finger.
  useEffect(() => {
    if (hasScrolledOnMount.current) {
      return;
    }

    const container = listRef.current;
    const selectedEl = selectedRef.current;

    if (!container || !selectedEl) {
      return;
    }

    hasScrolledOnMount.current = true;
    const targetTop =
      selectedEl.offsetTop - container.clientHeight / 2 + selectedEl.offsetHeight / 2;

    container.scrollTop = Math.max(0, targetTop);
  }, []);

  return (
    <div className="min-w-0">
      <div className={styles.columnHeader()}>{header}</div>
      <div ref={listRef} aria-label={ariaLabel} className={styles.column()} role="listbox">
        {items.map((item) => (
          <button
            key={item.key}
            ref={item.selected ? selectedRef : undefined}
            aria-selected={item.selected}
            className={styles.option()}
            data-disabled={item.disabled || undefined}
            data-selected={item.selected || undefined}
            disabled={item.disabled}
            role="option"
            type="button"
            onClick={() => onPick(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
});

TimeColumn.displayName = 'IdeasUI.TimeColumn';
