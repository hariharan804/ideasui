'use client';

import type {
  CalendarDate,
  CalendarEvent,
  FileRejection,
  TableColumnDef,
  TableRowData,
  TableSortDescriptor,
} from '@ideasui/react';

import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import Link from 'next/link';
import {
  Button,
  Calendar,
  Chip,
  FileUpload,
  fromISODate,
  InputField,
  Modal,
  Table,
  toast,
  toISODate,
} from '@ideasui/react';
import { COMPONENT_COUNT, COMPONENTS_LIST } from '@/components-registry';
import { ROUTES } from '@/config/routes';

interface CatalogRow extends TableRowData {
  readonly id: string;
  readonly component: string;
  readonly pkg: string;
  readonly category: string;
}

const SAMPLE_ROWS: readonly CatalogRow[] = [
  { id: 'r1', component: 'Table', pkg: '@ideasui/table', category: 'Data display' },
  { id: 'r2', component: 'Switch', pkg: '@ideasui/switch', category: 'Inputs' },
  { id: 'r3', component: 'Popover', pkg: '@ideasui/popover', category: 'Overlays' },
  { id: 'r4', component: 'Pagination', pkg: '@ideasui/pagination', category: 'Navigation' },
  { id: 'r5', component: 'Calendar', pkg: '@ideasui/calendar', category: 'Data display' },
  { id: 'r6', component: 'Modal', pkg: '@ideasui/modal', category: 'Overlays' },
  { id: 'r7', component: 'Tooltip', pkg: '@ideasui/tooltip', category: 'Overlays' },
  { id: 'r8', component: 'Spinner', pkg: '@ideasui/spinner', category: 'Feedback' },
  { id: 'r9', component: 'File upload', pkg: '@ideasui/file-upload', category: 'Inputs' },
  { id: 'r10', component: 'Toast', pkg: '@ideasui/toast', category: 'Feedback' },
];

const CALENDAR_EVENTS: readonly CalendarEvent[] = [
  { id: 'e1', date: '2026-12-09', title: 'Design review', color: 'primary', meta: '10:30 AM' },
  { id: 'e2', date: '2026-12-16', title: 'Docs update', color: 'success', meta: '2:00 PM' },
  { id: 'e3', date: '2026-12-23', title: 'Release check', color: 'warning', meta: '4:00 PM' },
];

const DEFAULT_CALENDAR_DATE = fromISODate('2026-12-16');
const MAX_FILE_BYTES = 5 * 1024 * 1024;

interface ShowcaseMeta {
  readonly id: string;
  readonly title: string;
  readonly keywords: string;
  readonly href: string;
}

const LIVE_DEMOS: readonly ShowcaseMeta[] = [
  {
    id: 'table',
    title: 'Table',
    keywords: 'table data rows columns sort grid category package',
    href: '/react/docs/components/table',
  },
  {
    id: 'calendar',
    title: 'Calendar',
    keywords: 'calendar date month schedule events keyboard',
    href: '/react/docs/components/calendar',
  },
  {
    id: 'file-upload',
    title: 'File upload',
    keywords: 'file upload dropzone drag pdf image validation size',
    href: '/react/docs/components/file-upload',
  },
  {
    id: 'modal',
    title: 'Modal',
    keywords: 'modal dialog overlay confirm escape focus',
    href: '/react/docs/components/modal',
  },
  {
    id: 'toast',
    title: 'Toast',
    keywords: 'toast notification alert status snackbar message',
    href: '/react/docs/components/toast',
  },
];

function CardHeader({
  title,
  description,
  href,
}: Readonly<{ title: string; description: string; href: string }>) {
  return (
    <div className="mb-4 flex min-h-0 items-start justify-between gap-3 lg:min-h-[4.25rem]">
      <div className="min-w-0">
        <h3 className="text-content-primary text-lg font-semibold tracking-tight">{title}</h3>
        <p className="text-content-secondary mt-1 text-[13px] leading-relaxed text-pretty">
          {description}
        </p>
      </div>
      <Link
        className="text-primary hover:text-primary/80 mt-0.5 inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold whitespace-nowrap transition-colors"
        href={href}
      >
        Docs
        <ArrowRight className="size-3.5 shrink-0" />
      </Link>
    </div>
  );
}

function LiveTableCard() {
  const [sort, setSort] = useState<TableSortDescriptor>({
    column: 'component',
    direction: 'ascending',
  });

  const sortedRows = useMemo(() => {
    const copy = [...SAMPLE_ROWS];

    copy.sort((a, b) => {
      const col = sort.column as 'component' | 'category';
      const cmp = a[col].localeCompare(b[col]);

      return sort.direction === 'ascending' ? cmp : -cmp;
    });

    return copy;
  }, [sort]);

  const columns: readonly TableColumnDef<CatalogRow>[] = useMemo(
    () => [
      { key: 'component', label: 'Component', allowsSorting: true },
      {
        key: 'pkg',
        label: 'Package',
        render: (row) => (
          <code className="text-content-secondary font-mono text-[13px]">{row.pkg}</code>
        ),
      },
      {
        key: 'category',
        label: 'Category',
        allowsSorting: true,
        render: (row) => (
          <Chip
            classNames={{ label: 'text-[13px] text-on-neutral-subtle' }}
            color="neutral"
            size="sm"
            variant="soft"
          >
            {row.category}
          </Chip>
        ),
      },
    ],
    [],
  );

  return (
    <article className="bg-surface border-border-base col-span-7 flex min-w-0 flex-col rounded-2xl border p-6 transition-colors max-lg:col-span-1 max-sm:p-4">
      <CardHeader
        description="Sortable columns browsing package names and component categories."
        href="/react/docs/components/table"
        title="Table"
      />
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
        <Table
          aria-label="Sample IdeasUI components table"
          classNames={{
            head: 'text-[13px] font-semibold max-sm:px-2',
            cell: 'text-[13px] max-sm:px-2',
          }}
          columns={columns}
          radius="md"
          rows={sortedRows}
          size="sm"
          sortDescriptor={sort}
          variant="default"
          onSortChange={setSort}
        />

        <p className="text-content-secondary hidden text-[13px] max-[419px]:block">
          Swipe horizontally to view all columns.
        </p>

        <div className="border-border-base flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-[13px]">
          <span className="text-content-secondary">
            Showing {sortedRows.length} of {COMPONENT_COUNT} documented components
          </span>
          <span className="text-content-tertiary font-mono">
            sort: {sort.column} ({sort.direction === 'ascending' ? 'asc' : 'desc'})
          </span>
        </div>
      </div>
    </article>
  );
}

function LiveCalendarCard() {
  const [date, setDate] = useState<CalendarDate | null>(DEFAULT_CALENDAR_DATE);
  const [eventNote, setEventNote] = useState<string>('Docs update · 2:00 PM');

  return (
    <article className="bg-surface border-border-base col-span-5 flex min-w-0 flex-col rounded-2xl border p-6 transition-colors max-lg:col-span-1 max-sm:p-4">
      <CardHeader
        description="Month grid with keyboard navigation and clickable event markers."
        href="/react/docs/components/calendar"
        title="Calendar"
      />
      <div className="bg-surface-subtle/60 border-border-base flex flex-1 flex-col items-center justify-between gap-4 rounded-xl border p-4 max-sm:overflow-x-auto max-sm:p-3">
        <div className="flex flex-1 items-center justify-center">
          <Calendar
            aria-label="Project schedule calendar"
            classNames={{
              weekday: 'text-content-secondary',
              cell: 'data-[outside=true]:not-data-[selected=true]:text-content-secondary',
              eventBar: '[&_.text-content-muted]:text-content-secondary',
            }}
            defaultFocusedDate="2026-12-16"
            events={CALENDAR_EVENTS}
            size="sm"
            value={date}
            variant="flat"
            onChange={setDate}
            onEventClick={(event) => {
              setEventNote(event.meta ? `${event.title} · ${event.meta}` : event.title);
            }}
          />
        </div>
        <div className="border-border-base flex w-full flex-wrap items-center justify-between gap-2 border-t pt-3 text-[13px]">
          <span className="text-content-primary font-mono font-medium tabular-nums">
            {date ? toISODate(date) : 'Pick a date'}
          </span>
          <span className="text-content-secondary truncate">{eventNote}</span>
        </div>
      </div>
    </article>
  );
}

function handleFileReject(rejections: FileRejection[]) {
  const first = rejections[0];

  if (first) {
    toast.error('File could not be added', { description: first.message });
  }
}

function LiveFileUploadCard() {
  const [fileCount, setFileCount] = useState(0);
  let fileStatusLabel = `${fileCount} files ready to attach.`;

  if (fileCount === 0) {
    fileStatusLabel = 'No files added yet.';
  } else if (fileCount === 1) {
    fileStatusLabel = '1 file ready to attach.';
  }

  return (
    <article className="bg-surface border-border-base col-span-4 flex min-w-0 flex-col rounded-2xl border p-6 transition-colors max-lg:col-span-1 max-sm:p-4">
      <CardHeader
        description="Type and size validation with instant feedback."
        href="/react/docs/components/file-upload"
        title="File upload"
      />
      <div className="flex flex-1 flex-col justify-between gap-4">
        <FileUpload
          multiple
          accept="image/*,.pdf"
          classNames={{ description: 'text-[13px]', label: 'text-[13px]' }}
          description="PNG, JPG, or PDF up to 5 MB."
          label="Attach design files"
          maxFiles={3}
          maxSize={MAX_FILE_BYTES}
          size="sm"
          onFileReject={handleFileReject}
          onFilesChange={(files) => setFileCount(files.length)}
        />
        <div className="border-border-base border-t pt-3 text-[13px]">
          <p className="text-content-secondary">{fileStatusLabel}</p>
        </div>
      </div>
    </article>
  );
}

function LiveModalCard() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <article className="bg-surface border-border-base col-span-4 flex min-w-0 flex-col rounded-2xl border p-6 transition-colors max-lg:col-span-1 max-sm:p-4">
      <CardHeader
        description="Accessible dialog with Escape close and focus return."
        href="/react/docs/components/modal"
        title="Modal"
      />
      <div className="flex flex-1 flex-col justify-between gap-4">
        <div className="bg-surface-subtle/60 border-border-base flex flex-1 flex-col justify-center gap-2 rounded-xl border p-4 text-[13px]">
          <p className="text-content-primary font-medium">Keyboard behavior</p>
          <p className="text-content-secondary leading-relaxed">
            Open the dialog, then press{' '}
            <kbd className="bg-background border-border-base text-content-primary rounded border px-1.5 py-0.5 font-mono text-[13px]">
              Esc
            </kbd>{' '}
            to close it and return focus to this button.
          </p>
        </div>

        <Button fullWidth color="primary" size="md" variant="solid" onPress={() => setIsOpen(true)}>
          Open modal
        </Button>
      </div>

      <Modal
        hasFooterDivider
        hasHeaderDivider
        isDismissable
        description="This publishes the draft changes to your workspace."
        footer={
          <div className="flex flex-wrap items-center justify-end gap-2">
            <Button size="sm" variant="outline" onPress={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button
              color="primary"
              size="sm"
              variant="solid"
              onPress={() => {
                setIsOpen(false);
                toast.success('Draft published in preview.');
              }}
            >
              Publish
            </Button>
          </div>
        }
        isOpen={isOpen}
        size="sm"
        title="Publish draft changes?"
        onOpenChange={setIsOpen}
      >
        <p className="text-content-secondary text-sm leading-relaxed">
          No real data is changed here — this dialog demonstrates IdeasUI&apos;s modal focus trap,
          backdrop, and keyboard close behavior.
        </p>
      </Modal>
    </article>
  );
}

function LiveToastCard() {
  return (
    <article className="bg-surface border-border-base col-span-4 flex min-w-0 flex-col rounded-2xl border p-6 transition-colors max-lg:col-span-1 max-sm:p-4">
      <CardHeader
        description="Stackable notifications from a single root Toaster."
        href="/react/docs/components/toast"
        title="Toast"
      />
      <div className="flex flex-1 flex-col justify-between gap-4">
        <div className="bg-surface-subtle/60 border-border-base flex flex-1 flex-col justify-center gap-1.5 rounded-xl border p-4 text-[13px]">
          <p className="text-content-primary font-medium">Live status feedback</p>
          <p className="text-content-secondary leading-relaxed">
            Click a trigger below to stack notifications in the bottom-right corner.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <Button
            fullWidth
            color="primary"
            size="sm"
            variant="soft"
            onPress={() =>
              toast.success('Settings saved', { description: 'Changes are active for your team.' })
            }
          >
            Show success
          </Button>
          <Button
            fullWidth
            color="neutral"
            size="sm"
            variant="outline"
            onPress={() =>
              toast.info('New update ready', { description: 'Review the changelog when free.' })
            }
          >
            Show info
          </Button>
          <Button
            fullWidth
            color="danger"
            size="sm"
            variant="outline"
            onPress={() =>
              toast.error('Upload failed', { description: 'Check your connection and retry.' })
            }
          >
            Show error
          </Button>
        </div>
      </div>
    </article>
  );
}

function SearchResultsPanel({
  query,
  matches,
  onClear,
}: Readonly<{
  query: string;
  matches: typeof COMPONENTS_LIST;
  onClear: () => void;
}>) {
  const summary = matches.length > 0 ? `Docs matching "${query}"` : `No docs found for "${query}"`;

  return (
    <div className="border-border-base bg-surface-subtle/60 mb-8 rounded-2xl border p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-content-secondary text-[13px] font-medium">{summary}</span>
        <button
          className="text-primary hover:text-primary/80 cursor-pointer text-[13px] font-semibold"
          type="button"
          onClick={onClear}
        >
          Clear search
        </button>
      </div>

      {matches.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {matches.map((comp) => (
            <Link
              key={comp.name}
              className="bg-background border-border-base hover:border-primary hover:text-primary text-content-primary inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[13px] font-medium transition-colors"
              href={comp.href}
            >
              <span>{comp.title}</span>
              <ArrowRight className="size-3.5 shrink-0" />
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** Searchable gallery featuring live Table, Calendar, FileUpload, Modal, and Toast demos. */
export function ComponentGallery() {
  const [query, setQuery] = useState('');
  const normalized = query.trim().toLowerCase();

  const visibleDemoIds = useMemo(() => {
    if (!normalized) {
      return new Set(LIVE_DEMOS.map((item) => item.id));
    }

    return new Set(
      LIVE_DEMOS.filter(
        (item) =>
          item.title.toLowerCase().includes(normalized) || item.keywords.includes(normalized),
      ).map((item) => item.id),
    );
  }, [normalized]);

  const matchingCatalogLinks = useMemo(() => {
    if (!normalized) {
      return [];
    }

    return COMPONENTS_LIST.filter(
      (item) =>
        item.title.toLowerCase().includes(normalized) ||
        item.name.toLowerCase().includes(normalized) ||
        item.description.toLowerCase().includes(normalized) ||
        (item.category ?? '').toLowerCase().includes(normalized),
    ).slice(0, 8);
  }, [normalized]);

  const hasAnyLiveMatch = visibleDemoIds.size > 0;

  return (
    <section className="py-20 max-lg:py-16 max-sm:py-12" id="gallery">
      <div className="mx-auto max-w-7xl px-6 max-sm:px-4">
        {/* Header + live search */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 max-md:flex-col max-md:items-stretch max-sm:mb-8">
          <div className="max-w-xl">
            <h2
              className="text-content-primary font-bold tracking-[-0.025em] text-balance"
              style={{ fontSize: 'clamp(1.75rem, 1.35rem + 1.4vw, 2.4rem)', lineHeight: 1.12 }}
            >
              Try real components
            </h2>
            <p className="text-content-secondary mt-2.5 text-base leading-relaxed text-pretty max-sm:text-sm">
              Interact with five core components below, or search across all {COMPONENT_COUNT}+
              documented components.
            </p>
          </div>

          <div className="flex w-full max-w-sm flex-col gap-2 max-md:max-w-none">
            <InputField
              placeholder="Search Table, Calendar, Drawer..."
              slotProps={{ input: { 'aria-label': 'Search components' } }}
              startContent={<Search className="size-4" />}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>

        {/* Catalog search results across all documented components */}
        {normalized ? (
          <SearchResultsPanel
            matches={matchingCatalogLinks}
            query={query.trim()}
            onClear={() => setQuery('')}
          />
        ) : null}

        {/* Varied bento grid of 5 live interactive demos */}
        {hasAnyLiveMatch ? (
          <div className="grid grid-cols-12 gap-5 max-lg:grid-cols-1">
            {visibleDemoIds.has('table') ? <LiveTableCard /> : null}
            {visibleDemoIds.has('calendar') ? <LiveCalendarCard /> : null}
            {visibleDemoIds.has('file-upload') ? <LiveFileUploadCard /> : null}
            {visibleDemoIds.has('modal') ? <LiveModalCard /> : null}
            {visibleDemoIds.has('toast') ? <LiveToastCard /> : null}
          </div>
        ) : (
          <div className="border-border-base bg-surface-subtle/50 rounded-2xl border p-8 text-start">
            <p className="text-content-secondary text-sm">
              None of the five live previews match &quot;{query.trim()}&quot;. Use the doc links
              above or browse the full catalog.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button size="sm" variant="outline" onPress={() => setQuery('')}>
                Reset search
              </Button>
              <Link
                className="text-primary hover:text-primary/80 inline-flex items-center gap-1 text-[13px] font-semibold"
                href={ROUTES.docs.components}
              >
                Browse all {COMPONENT_COUNT} components
                <ArrowRight className="size-3.5 shrink-0" />
              </Link>
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-end max-sm:justify-start">
          <Link
            className="text-content-primary hover:text-primary inline-flex items-center gap-1.5 text-sm font-semibold transition-colors"
            href={ROUTES.docs.components}
          >
            Browse all {COMPONENT_COUNT} components
            <ArrowRight className="size-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
