'use client';

import { useState } from 'react';
import { Check, CircleAlert } from 'lucide-react';
import { Button } from '@ideasui/react';

const DEMO_CONTROLS = [
  { id: 'invite', label: 'Send invite' },
  { id: 'export', label: 'Export CSV' },
  { id: 'archive', label: 'Archive project' },
] as const;

const TESTED_ITEMS = [
  '43 of 43 component packages include Vitest + React Testing Library unit tests.',
  '8 of 43 packages run automated vitest-axe assertions: dropdown-menu, pagination, popover, sidebar, spinner, switch, table, and tooltip.',
  'Core interactive controls use React Aria primitives with visible keyboard focus rings.',
  'Overlay dialogs (Modal, Drawer, Popover) support Escape dismissal.',
] as const;

const PENDING_ITEMS = [
  '35 of 43 packages do not yet include automated axe assertions (including button, calendar, modal, toast, file-upload, and input-field).',
  'No independent WCAG 2.1 AA audit or VPAT certificate has been completed.',
  'TODO: Publish manual screen-reader test results across VoiceOver, NVDA, and TalkBack.',
] as const;

/** Honest accessibility section with a real keyboard demo and verified test status. */
export function AccessibilitySection() {
  const [lastEvent, setLastEvent] = useState<string>(
    'Press Tab to move between the buttons below.',
  );

  return (
    <section className="py-20 max-lg:py-16 max-sm:py-12" id="accessibility">
      <div className="mx-auto max-w-7xl px-6 max-sm:px-4">
        <div className="mb-10 max-w-2xl">
          <h2
            className="text-content-primary font-bold tracking-[-0.025em] text-balance"
            style={{ fontSize: 'clamp(1.75rem, 1.35rem + 1.4vw, 2.4rem)', lineHeight: 1.12 }}
          >
            Accessibility, clearly documented
          </h2>
          <p className="text-content-secondary mt-2.5 text-base leading-relaxed text-pretty max-sm:text-sm">
            We build with keyboard access and semantic HTML in mind, and we list what is and is not
            automatically tested today.
          </p>
        </div>

        {/* Interactive keyboard demo */}
        <div className="bg-surface border-border-base mb-6 rounded-2xl border p-6 max-sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-content-primary text-base font-semibold">Keyboard focus demo</h3>
              <p className="text-content-secondary mt-1 text-[13px]">
                Use{' '}
                <kbd className="bg-surface-subtle border-border-base text-content-primary rounded border px-1.5 py-0.5 font-mono text-[13px]">
                  Tab
                </kbd>{' '}
                to focus and{' '}
                <kbd className="bg-surface-subtle border-border-base text-content-primary rounded border px-1.5 py-0.5 font-mono text-[13px]">
                  Enter
                </kbd>{' '}
                or{' '}
                <kbd className="bg-surface-subtle border-border-base text-content-primary rounded border px-1.5 py-0.5 font-mono text-[13px]">
                  Space
                </kbd>{' '}
                to activate.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {DEMO_CONTROLS.map((control) => (
                <Button
                  key={control.id}
                  color="primary"
                  size="sm"
                  variant="outline"
                  onFocus={() => setLastEvent(`Focused "${control.label}"`)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      setLastEvent(
                        `Pressed ${event.key === ' ' ? 'Space' : 'Enter'} on "${control.label}"`,
                      );
                    }
                  }}
                  onPress={() => setLastEvent(`Activated "${control.label}"`)}
                >
                  {control.label}
                </Button>
              ))}
            </div>
          </div>

          <div
            aria-live="polite"
            className="bg-surface-subtle border-border-base text-content-primary mt-5 rounded-xl border px-4 py-3 font-mono text-[13px]"
          >
            {lastEvent}
          </div>
        </div>

        {/* Honest tested vs not-yet-tested breakdown */}
        <div className="grid grid-cols-2 gap-5 max-md:grid-cols-1">
          <div className="bg-surface border-border-base rounded-2xl border p-6 max-sm:p-5">
            <h3 className="text-content-primary text-base font-semibold">
              What is tested automatically
            </h3>
            <ul className="text-content-secondary mt-4 flex flex-col gap-3 text-[13px] leading-relaxed">
              {TESTED_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="text-success mt-0.5 size-4 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-surface-subtle/60 border-border-base rounded-2xl border p-6 max-sm:p-5">
            <h3 className="text-content-primary text-base font-semibold">What is not tested yet</h3>
            <ul className="text-content-secondary mt-4 flex flex-col gap-3 text-[13px] leading-relaxed">
              {PENDING_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CircleAlert className="text-warning mt-0.5 size-4 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
