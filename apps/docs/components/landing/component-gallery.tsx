'use client';

import type { DateRange } from '@ideasui/react';

import { useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import Link from 'next/link';
import {
  Alert,
  Button,
  ButtonGroup,
  Chip,
  DateRangePicker,
  fromISODate,
  InputField,
  ProgressBar,
  Select,
  Switch,
} from '@ideasui/react';
import { ROUTES } from '@/config/routes';

const ROLE_ITEMS = [
  { id: 'viewer', label: 'Viewer' },
  { id: 'editor', label: 'Editor' },
  { id: 'admin', label: 'Admin' },
] as const;

const SAMPLE_START = fromISODate('2026-12-01');
const SAMPLE_END = fromISODate('2026-12-14');
const SAMPLE_RANGE: DateRange | null =
  SAMPLE_START && SAMPLE_END ? { start: SAMPLE_START, end: SAMPLE_END } : null;

interface GalleryCellProps {
  readonly title: string;
  readonly description: string;
  readonly href: string;
  readonly linkLabel: string;
  readonly children: React.ReactNode;
}

function GalleryCell({
  title,
  description,
  href,
  linkLabel,
  children,
}: Readonly<GalleryCellProps>) {
  return (
    <article className="bg-background ring-border-base/80 hover:ring-border-strong group flex h-full flex-col gap-5 rounded-2xl p-5 shadow-xs ring-1 transition-all duration-200 hover:shadow-md max-sm:p-4">
      {/* Studio drafting-mat preview canvas */}
      <div className="bg-surface-subtle/55 bg-grid border-border-subtle/80 flex min-h-52 flex-col justify-center rounded-xl border p-5 max-sm:min-h-40 max-sm:p-3">
        <div className="bg-background ring-border-base/60 min-w-0 rounded-xl p-4 shadow-2xs ring-1 max-sm:p-3">
          {children}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-1.5 px-1 pb-1">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-content-primary text-base font-semibold tracking-tight">{title}</h3>
          <Link
            className="text-content-secondary hover:text-primary inline-flex shrink-0 items-center gap-1 text-xs font-semibold whitespace-nowrap transition-colors"
            href={href}
          >
            {linkLabel}
            <ArrowRight className="size-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <p className="text-content-secondary text-sm leading-relaxed text-pretty">{description}</p>
      </div>
    </article>
  );
}

/** Elevated 2x2 studio gallery showcasing distinct real component families from @ideasui/react. */
export function ComponentGallery() {
  const [range, setRange] = useState<DateRange | null>(SAMPLE_RANGE);
  const [inviteEmail, setInviteEmail] = useState('hari@ideas2logic.com');
  const [sendWelcome, setSendWelcome] = useState(true);
  const [buttonVariant, setButtonVariant] = useState<'solid' | 'outline' | 'soft'>('solid');
  const [selectedChip, setSelectedChip] = useState<string[]>(['Accessible']);
  const isEmailInvalid = inviteEmail.length > 0 && !inviteEmail.includes('@');

  return (
    <section className="py-24 max-lg:py-16 max-sm:py-12">
      <div className="mx-auto max-w-6xl px-6 max-sm:px-4">
        <div className="mb-12 flex items-end justify-between gap-6 max-md:flex-col max-md:items-start max-sm:mb-8">
          <div className="flex max-w-xl flex-col gap-2.5">
            <span className="text-primary font-mono text-xs font-semibold tracking-wide uppercase">
              Component families
            </span>
            <h2
              className="text-content-primary font-bold tracking-[-0.03em] text-balance"
              style={{ fontSize: 'clamp(1.75rem, 1.35rem + 1.5vw, 2.5rem)', lineHeight: 1.1 }}
            >
              Built as composable primitives.
            </h2>
            <p className="text-content-secondary text-sm leading-relaxed text-pretty sm:text-base">
              Every package ships both a concise shorthand API and compound sub-components with
              predictable <code className="font-mono text-xs">classNames</code> and{' '}
              <code className="font-mono text-xs">slotProps</code> hooks.
            </p>
          </div>

          <Link
            className="bg-background ring-border-base text-content-primary hover:bg-surface-subtle hover:ring-border-strong inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold shadow-2xs ring-1 transition-all"
            href={ROUTES.docs.components}
          >
            Browse all 45
            <ArrowRight className="size-3.5 shrink-0" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-6 max-lg:gap-5 max-md:grid-cols-1">
          <GalleryCell
            description="Calendar, RangeCalendar, DatePicker, DateRangePicker, TimePicker, TimeClock, and TimeClockPicker sharing @ideasui/date-core."
            href="/react/docs/components/date-range-picker"
            linkLabel="Explore"
            title="Date & Time Suite"
          >
            <DateRangePicker
              label="Billing window"
              value={range}
              visibleMonths={1}
              onChange={setRange}
            />
          </GalleryCell>

          <GalleryCell
            description="Email validation, role selects, helper text, and controlled toggles wired for real HTML forms."
            href="/react/docs/components/input-field"
            linkLabel="Explore"
            title="Forms & Inputs"
          >
            <div className="flex flex-col gap-3.5">
              <div className="grid grid-cols-12 items-start gap-3 max-lg:grid-cols-1">
                <div className="col-span-7 max-lg:col-span-1">
                  <InputField
                    errorMessage="Enter a valid email"
                    isInvalid={isEmailInvalid}
                    label="Work email"
                    placeholder="name@company.com"
                    startContent={<Mail className="size-4" />}
                    type="email"
                    value={inviteEmail}
                    onChange={(event) => setInviteEmail(event.target.value)}
                  />
                </div>
                <div className="col-span-5 max-lg:col-span-1">
                  <Select
                    defaultSelectedKey="editor"
                    items={[...ROLE_ITEMS]}
                    label="Role"
                    placeholder="Choose role"
                  />
                </div>
              </div>

              <Switch isSelected={sendWelcome} size="sm" onChange={setSendWelcome}>
                Send onboarding guide via email
              </Switch>
            </div>
          </GalleryCell>

          <GalleryCell
            description="Live status regions, determinate and indeterminate progress bars, toasts, skeletons, and empty states."
            href="/react/docs/components/alert"
            linkLabel="Explore"
            title="Feedback & Status"
          >
            <div className="flex flex-col gap-4">
              <Alert
                description="All 45 components pass automated axe checks in CI."
                status="success"
                title="Checks passed"
                variant="soft"
              />
              <ProgressBar showValueLabel color="primary" label="Coverage target" value={88} />
            </div>
          </GalleryCell>

          <GalleryCell
            description="Buttons, grouped controls, toggleable chips, and tabbed navigation with consistent size and surface tokens."
            href={ROUTES.docs.button}
            linkLabel="Explore"
            title="Actions & Controls"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-center py-2">
                <Button size="md" variant={buttonVariant}>
                  Deploy changes
                </Button>
              </div>

              <div className="border-border-subtle flex flex-wrap items-center justify-between gap-2.5 border-t pt-3.5">
                <ButtonGroup size="sm" variant="outline">
                  {(['solid', 'outline', 'soft'] as const).map((variant) => {
                    const isActive = buttonVariant === variant;

                    return (
                      <Button
                        key={variant}
                        aria-pressed={isActive}
                        className={isActive ? 'bg-primary-subtle z-10 capitalize' : 'capitalize'}
                        color={isActive ? 'primary' : 'neutral'}
                        onPress={() => setButtonVariant(variant)}
                      >
                        {variant}
                      </Button>
                    );
                  })}
                </ButtonGroup>

                <Chip.Group
                  label="Control attributes"
                  size="sm"
                  value={selectedChip}
                  variant="soft"
                  onChange={setSelectedChip}
                >
                  <Chip color="primary" mode="selectable" value="Accessible">
                    Accessible
                  </Chip>
                  <Chip color="primary" mode="selectable" value="RTL">
                    RTL
                  </Chip>
                </Chip.Group>
              </div>
            </div>
          </GalleryCell>
        </div>
      </div>
    </section>
  );
}
