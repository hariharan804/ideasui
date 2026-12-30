# Calendar — TRD (Technical Reference Document)

## 1. Overview

The **`@ideasui/calendar`** component is the standalone, inline, accessible **Calendar** surface in the IdeasUI date ecosystem. It shares the universal, zero-DOM **`@ideasui/date-core`** engine with `@ideasui/date-picker`, `@ideasui/time-picker`, future React Native components, and standalone Calendar apps.

- **Package:** `@ideasui/calendar` (`packages/components/calendar/`)
- **Re-exported by:** `@ideasui/react`
- **Category:** Data Display / Forms & Inputs
- **Theme Recipe:** `packages/core/theme/src/recipes/calendar/` (`calendar.ts`, `calendar.css`)
- **Core Dependency:** `@ideasui/date-core` (powered by `@internationalized/date@^3.12.2`)
- **Scope Boundary:** This package covers **single-date & inline event calendars** (Month, Week, Year, Decade views). **Date-range / multi-month range selection** (`RangeCalendar`) is intentionally reserved for a future **Pro** release.

---

## 2. Why a Standalone `@ideasui/calendar`?

| Use Case                                                     | Recommended Component                              |
| ------------------------------------------------------------ | -------------------------------------------------- |
| Form field with floating popover trigger                     | `@ideasui/date-picker`                             |
| Always-visible inline booking / scheduling calendar          | **`@ideasui/calendar`**                            |
| Separate Calendar App (Month / Week / Day / Agenda / Events) | **`@ideasui/calendar`** + **`@ideasui/date-core`** |
| React Native (iOS / Android / Hermes) Calendar UI            | `@ideasui/date-core` directly (zero DOM, zero CSS) |
| Time-of-day selection & slot booking                         | `@ideasui/time-picker`                             |

---

## 3. Architecture & Dependency Direction (Strict DAG)

```mermaid
flowchart TD
    ID["@internationalized/date (^3.12.2)"]
    DC["@ideasui/date-core\n(Zero DOM • Zero CSS • LRU Cache • Web + RN)"]
    CAL["@ideasui/calendar\n(Web UI — Inline Grid + Events + Views)"]
    DP["@ideasui/date-picker\n(Web UI — Popover Picker)"]
    RN["React Native Calendar\n(Future — consumes date-core)"]
    APP["Standalone Calendar App\n(Month / Week / Agenda / Events)"]

    ID --> DC
    DC --> CAL
    DC --> DP
    DC --> RN
    CAL --> APP
    DC --> APP
```

### Allowed Dependencies

```
@ideasui/calendar  → @ideasui/date-core, @ideasui/theme, @ideasui/utils
```

- **Allowed:** Declare internal dependencies with `"workspace:*"`.
- **Forbidden:** Importing from `@ideasui/react` or another component's private `src/` path.
- **Forbidden:** Circular dependencies.

---

## 4. Directory Map

```text
packages/components/calendar/
├── src/
│   ├── calendar.tsx              ← Root Calendar (forwardRef, memo, displayName: IdeasUI.Calendar)
│   ├── calendar-header.tsx       ← Prev/Next nav, view toggle title, optional Today button & view switcher
│   ├── calendar-month-view.tsx   ← Weekday headers + 6×7 fixed-week month grid (`role="grid"`)
│   ├── calendar-week-view.tsx    ← Single 7-day strip built via `buildWeekDays()`
│   ├── calendar-year-view.tsx    ← 12-month grid built via `buildYearGrid()`
│   ├── calendar-decade-view.tsx  ← 12-year decade grid built via `buildDecadeGrid()`
│   ├── calendar-event-bar.tsx    ← Fixed-height inline event details bar (mobile touch + hover, 0px CLS)
│   ├── calendar.types.ts         ← Public TypeScript interfaces & JSDoc
│   └── index.ts                  ← 'use client' barrel export (re-exports date-core helpers)
├── __tests__/
│   └── calendar.test.tsx         ← Vitest + RTL + vitest-axe (zero violations)
├── stories/
│   └── calendar.stories.tsx      ← Storybook stories
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md                     ← Minimal npm README generated via scripts/generate-readme.mjs
```

---

## 5. Views & Granularity Modes

| Prop                   | Values                                                        | Purpose                                                                    |
| ---------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `defaultView` / `view` | `'month' \| 'week' \| 'year' \| 'decade'`                     | Controls active view (supports controlled & uncontrolled state).           |
| `onViewChange`         | `(view: CalendarViewMode) => void`                            | Fired when user drills up/down or switches view tabs.                      |
| `fixedWeeks`           | `boolean` _(default `true`)_                                  | Always renders 6 week rows (42 cells) in month view so height never jumps. |
| `showOutsideDays`      | `boolean` _(default `true`)_                                  | Shows dimmed leading/trailing days from adjacent months.                   |
| `showWeekNumbers`      | `boolean` _(default `false`)_                                 | Optional ISO week-number column for enterprise scheduling apps.            |
| `showTodayButton`      | `boolean` _(default `true`)_                                  | Quick jump back to today (and optionally select today).                    |
| `firstDayOfWeek`       | `'sun' \| 'mon' \| 'tue' \| 'wed' \| 'thu' \| 'fri' \| 'sat'` | Overrides locale default week start.                                       |

---

## 6. Props & Customization API

### 6.1 Core Selection & Navigation

| Prop                                 | Type                                            | Default      | Description                                                                          |
| ------------------------------------ | ----------------------------------------------- | ------------ | ------------------------------------------------------------------------------------ |
| `value`                              | `DateInput \| null`                             | —            | Controlled selected date (`CalendarDate`, `DateValue`, JS `Date`, ISO `YYYY-MM-DD`). |
| `defaultValue`                       | `DateInput \| null`                             | —            | Uncontrolled initial selected date.                                                  |
| `onChange`                           | `(date: CalendarDate \| null) => void`          | —            | Fired on selection or deselect.                                                      |
| `focusedDate` / `defaultFocusedDate` | `DateInput`                                     | today        | Controlled/uncontrolled visible month/week focus.                                    |
| `onFocusChange`                      | `(date: CalendarDate) => void`                  | —            | Fired when navigating months/weeks/years.                                            |
| `allowDeselect`                      | `boolean`                                       | `false`      | Clicking the selected date clears it to `null`.                                      |
| `minValue` / `maxValue`              | `DateInput`                                     | —            | Inclusive selectable date bounds.                                                    |
| `unavailableRanges`                  | `readonly DateRange[]`                          | —            | Blocked date intervals (e.g., holidays, maintenance windows).                        |
| `isDateUnavailable`                  | `(date: CalendarDate) => boolean`               | —            | Custom disabled-date predicate (e.g., weekends).                                     |
| `locale`                             | `string`                                        | `'en-US'`    | BCP-47 locale for headers, weekday labels, and weekends.                             |
| `variant`                            | `'surface' \| 'bordered' \| 'flat' \| 'shadow'` | `'bordered'` | Visual container surface.                                                            |
| `size`                               | `'sm' \| 'md' \| 'lg'`                          | `'md'`       | Scales header, weekday labels, cells, and spacing.                                   |
| `fullWidth`                          | `boolean`                                       | `false`      | Stretches calendar grid to fill parent container width.                              |
| `isDisabled` / `isReadOnly`          | `boolean`                                       | `false`      | Disables interaction or keeps readable-only.                                         |

### 6.2 Events & Custom Rendering (Calendar App Ready)

| Prop            | Type                                                                                                     | Description                                                                                            |
| --------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `events`        | `readonly CalendarEvent[]`                                                                               | Optional lightweight event list keyed by ISO `YYYY-MM-DD` date (`{ id, date, title, color?, meta? }`). |
| `renderDay`     | `(cell: CalendarDayCell, state: { isSelected: boolean; events: readonly CalendarEvent[] }) => ReactNode` | Custom day cell content (event dots, availability badges, prices, booking counts).                     |
| `renderHeader`  | `(ctx: CalendarHeaderContext) => ReactNode`                                                              | Custom toolbar slot for Calendar App view switchers or filters.                                        |
| `getDayDetails` | `(cell: CalendarDayCell, events: readonly CalendarEvent[]) => ReactNode`                                 | Fixed-height inline event details bar shown on hover, focus, or mobile tap (**0px layout shift**).     |
| `onEventClick`  | `(event: CalendarEvent) => void`                                                                         | Callback when clicking an event pill inside the details bar or week cell.                              |

### 6.3 Styling Overrides (`classNames` & `slotProps`)

All shorthand slots expose both `classNames` and `slotProps`, always spreading `{...slotProps?.<slot>}` **before** merged `className`.

| Slot               | `data-slot`            | BEM Class                        |
| ------------------ | ---------------------- | -------------------------------- |
| Root               | `calendar`             | `.ideasui-calendar`              |
| Header             | `calendar-header`      | `.ideasui-calendar__header`      |
| Title Button       | `calendar-title`       | `.ideasui-calendar__title`       |
| Prev / Next Button | `calendar-nav-button`  | `.ideasui-calendar__nav-button`  |
| Weekday Row        | `calendar-weekdays`    | `.ideasui-calendar__weekdays`    |
| Grid               | `calendar-grid`        | `.ideasui-calendar__grid`        |
| Day Cell           | `calendar-cell`        | `.ideasui-calendar__cell`        |
| Month / Year Cell  | `calendar-period-cell` | `.ideasui-calendar__period-cell` |
| Event Bar          | `calendar-event-bar`   | `.ideasui-calendar__event-bar`   |
| Footer             | `calendar-footer`      | `.ideasui-calendar__footer`      |

---

## 7. Design Tokens & Theme Rules

- **Semantic OKLCH tokens only** — never hardcode raw Tailwind palette colors (`gray-*`, `blue-*`, etc.) or `dark:` modifiers.
- **No Tailwind v4 alphabetical attribute clashes** — always scope state overrides cleanly with `not-data-[selected=true]:`:
  - `data-[outside=true]:not-data-[selected=true]:text-content-muted/60`
  - `data-[weekend=true]:not-data-[selected=true]:text-content-secondary`
  - `data-[today=true]:not-data-[selected=true]:ring-1 data-[today=true]:not-data-[selected=true]:ring-primary/50`
  - `data-[selected=true]:bg-primary data-[selected=true]:text-on-primary`
- **No Fumadocs / precompiled CSS collision** — keep desktop classes as the base and use `max-sm:*` for mobile-only overrides.
- **Logical RTL properties** (`ps-*`, `pe-*`, `ms-*`, `me-*`, `border-s`, `border-e`, `rtl:rotate-180`).
- **Reduced motion** honored via `@media (prefers-reduced-motion: reduce)` in `calendar.css`.

---

## 8. Performance & Stability Requirements

1. **Reuse `@ideasui/date-core` caches** — bounded LRU `DateFormatter` cache (64 entries), frozen weekday/month label arrays (32 entries), and single-pass `normalizeConstraints()` inside `buildMonthMatrix` / `buildWeekDays`.
2. **Event indexing in $O(n)$ once via `useMemo`** — build a `Map<string, CalendarEvent[]>` keyed by `cell.key` (`YYYY-MM-DD`) so day cell lookup is $O(1)$ per cell (never `.filter()` across 42 cells).
3. **Zero layout-shift event bar** — `calendar-event-bar` reserves a fixed height (`h-[56px] w-0 min-w-full shrink-0 overflow-y-auto`) when `getDayDetails` or `events` are provided, eliminating hover/tap blinking loops.
4. **Hover preview clearing at grid wrapper** — attach `onMouseLeave` on a non-ARIA wrapper around `role="grid"`, never on individual day cells.
5. **No wasted state updates** — guard preview state updates (`prev?.key === cell.key ? prev : ...`) and memoize `weekdayHeaders`.
6. **Zero duplicate weekday keys** — derive weekday header keys from the first week's unique ISO date keys (`weeks[0][offset].key`).
7. **Bundle hygiene** — `'use client';` preserved via `tsup-config.mjs`, `sideEffects: false`, zero runtime `react-dom` leakage in `@ideasui/date-core`.

---

## 9. Shared `@ideasui/date-core` Helpers

Consumer apps can import all date conversion helpers directly from `@ideasui/calendar`, `@ideasui/date-picker`, or `@ideasui/react`:

```ts
// Load (Database / API → Picker / Calendar)
fromISODate('2026-11-07'); // → CalendarDate (2026-11-07)
parseDateValue('07-11-2026', 'DD-MM-YYYY'); // → CalendarDate (2026-11-07)
fromJSDate(new Date('2026-11-07T15:48:00Z')); // → local CalendarDate (no UTC day shift)

// Save / Format (Picker / Calendar → Database / UI)
toISODate(date); // → '2026-11-07' (date-only)
formatDateValue(date, 'DD-MM-YYYY'); // → '07-11-2026'
formatDateValue(date, 'DD MMM YYYY'); // → '07 Nov 2026'
toUTCISOString(date, time); // → '2026-11-07T10:18:00.000Z' (UTC for DB)
toJSDate(date); // → native JS Date
```

---

## 10. Accessibility (WCAG 2.1 AA)

- Semantic `role="grid"` → `role="row"` (`display: contents`) → `role="gridcell"` → `<button>` hierarchy in month view.
- `aria-current="date"` on today, `aria-pressed` on selectable day/month/year buttons, `aria-live="polite"` + `role="status"` on the inline event details bar.
- Full keyboard navigation: `ArrowLeft`/`ArrowRight` (RTL mirrored), `ArrowUp`/`ArrowDown`, `PageUp`/`PageDown` (prev/next month, `Shift` for year), `Home`/`End`, `Enter`/`Space`.
- Passes `vitest-axe` with zero violations across default, constrained, event, and RTL states.

---

## 11. Planned Showcases & MDX Documentation

Path: `apps/docs/content/react/components/(data-display)/calendar.mdx`

1. `calendar-default` — Clean bordered inline month calendar with live selected ISO chip.
2. `calendar-variants` — `bordered`, `surface`, `shadow`, `flat` comparison grid.
3. `calendar-sizes` — `sm`, `md`, `lg` density showcase.
4. `calendar-views` — Switch between Month, Week (`buildWeekDays`), Year, and Decade views.
5. `calendar-constraints` — `minValue`, `maxValue`, weekends, and holiday `unavailableRanges`.
6. `calendar-events` — Event dots + fixed-height mobile-touch-friendly details bar + live agenda list.
7. `calendar-custom-day` — Custom `renderDay` showing pricing/availability badges (booking app pattern).
8. `calendar-week-numbers` — Enterprise ISO week-number layout.
9. `calendar-rtl` — Arabic (`dir="rtl"`, `locale="ar-SA"`) mirrored calendar.

---

## 12. Checklist Before Publishing `@ideasui/calendar`

- [ ] `packages/components/calendar/` built with `'use client';` preserved on line 1 of `dist/index.mjs`.
- [ ] Recipe added in `packages/core/theme/src/recipes/calendar/` and compiled into `@ideasui/styles`.
- [ ] Registered in `@ideasui/react`, `apps/docs/components-registry.ts`, `meta.json`, `components-bem.ts`, `thumbnails/`, and `props-extractor.config.mjs`.
- [ ] Minimal npm `README.md` generated via `node scripts/generate-readme.mjs calendar`.
- [ ] `pnpm extract:props`, `eslint --max-warnings=0`, `typecheck`, `vitest` (`vitest-axe` 0 violations), and `build` all pass.
- [ ] `RangeCalendar` kept excluded for the future Pro version.
