import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/config/routes';

interface IndexEntry {
  readonly label: string;
  readonly slug: string;
}

const INDEX_ENTRIES: readonly IndexEntry[] = [
  { label: 'Calendar', slug: 'calendar' },
  { label: 'RangeCalendar', slug: 'range-calendar' },
  { label: 'DatePicker', slug: 'date-picker' },
  { label: 'DateRangePicker', slug: 'date-range-picker' },
  { label: 'TimeClock', slug: 'time-clock' },
  { label: 'TimeClockPicker', slug: 'time-clock-picker' },
  { label: 'TimePicker', slug: 'time-picker' },
  { label: 'Stepper', slug: 'stepper' },
  { label: 'Table', slug: 'table' },
  { label: 'Drawer', slug: 'drawer' },
  { label: 'Modal', slug: 'modal' },
  { label: 'Toast', slug: 'toast' },
  { label: 'FileUpload', slug: 'file-upload' },
  { label: 'Tabs', slug: 'tabs' },
  { label: 'Select', slug: 'select' },
  { label: 'Switch', slug: 'switch' },
  { label: 'Chip', slug: 'chip' },
  { label: 'Alert', slug: 'alert' },
  { label: 'ProgressBar', slug: 'progress-bar' },
  { label: 'EmptyState', slug: 'empty-state' },
];

/** Clean elevated package index strip — wraps on desktop/tablet, scrolls smoothly on mobile. */
export function MarqueeStrip() {
  return (
    <section
      aria-label="Included components index"
      className="border-border-subtle/80 bg-surface-subtle/35 border-y py-7 max-sm:py-5"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 max-sm:px-4">
        <div className="flex items-center justify-between gap-4">
          <span className="text-content-tertiary font-mono text-xs tracking-wide uppercase">
            43 packages · tree-shakeable ESM
          </span>

          <Link
            className="text-content-primary hover:text-primary inline-flex shrink-0 items-center gap-1 text-xs font-semibold transition-colors"
            href={ROUTES.docs.components}
          >
            View all 45
            <ArrowRight className="size-3.5 shrink-0" />
          </Link>
        </div>

        <nav
          aria-label="Browse popular components"
          className="flex scrollbar-none flex-wrap items-center gap-2 max-sm:flex-nowrap max-sm:overflow-x-auto max-sm:pb-1"
        >
          {INDEX_ENTRIES.map((entry) => (
            <Link
              key={entry.slug}
              className="bg-background ring-border-base/80 hover:ring-primary/40 hover:text-primary text-content-secondary shrink-0 rounded-full px-3 py-1.5 text-xs font-medium shadow-2xs ring-1 transition-all duration-150"
              href={`/react/docs/components/${entry.slug}`}
            >
              {entry.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
