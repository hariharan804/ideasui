# DatePicker Ecosystem — TRD (Technical Reference Document)

## 1. Overview

The IdeasUI date ecosystem uses a **universal, multi-platform 2-layer architecture** so a single date engine powers **Web**, **React Native (iOS / Android / Hermes)**, and a **separate Calendar App** with zero duplicated logic.

- **Packages:**
  - **`@ideasui/date-core`** (`packages/core/date-core/`) — Pure JS/TS date utilities, adapters, cached `Intl` formatters, grid matrix builders, and DOM-free headless React hooks (**universal: Web, Node, React Native**).
  - **`@ideasui/calendar`** (`packages/components/calendar/`) — Accessible web calendar grid (Month, Year, Decade views, single/range modes, custom `renderDay` slot for Calendar App events).
  - **`@ideasui/date-picker`** (`packages/components/date-picker/`) — Single-date picker (segmented keyboard input, popover trigger, quick presets, form parity).
  - **`@ideasui/date-range-picker`** (`packages/components/date-range-picker/`) — Dual-month range picker reusing `@ideasui/calendar` + `@ideasui/date-core`.
- **Category:** Forms & Inputs
- **Recipe Locations (Web):**
  - `packages/core/theme/src/recipes/calendar/`
  - `packages/core/theme/src/recipes/date-picker/`
- **Date Engine:** **`@internationalized/date`** (`^3.12.2`, already in `pnpm-lock.yaml` via `react-aria-components`)

---

## 2. Date Package Decision: `@internationalized/date` vs `date-fns`

| Criteria                            | **`@internationalized/date`** (Chosen)                                                 | `date-fns`               | `dayjs`                |
| ----------------------------------- | -------------------------------------------------------------------------------------- | ------------------------ | ---------------------- |
| Already in lockfile                 | **Yes** (`3.12.2`)                                                                     | No (+new dep)            | No (+new dep)          |
| Web **and** React Native (Hermes)   | **Yes** (pure JS, zero DOM)                                                            | Yes                      | Yes                    |
| Native **React Aria** compatibility | **100% native** (`CalendarDate`, `DateValue`)                                          | Requires glue adapters   | Requires glue adapters |
| Timezone & DST safety               | **Built-in** (no UTC off-by-1 bugs)                                                    | Requires `@date-fns/tz`  | Requires plugins       |
| Non-Gregorian calendar systems      | **Built-in** (Islamic, Buddhist, etc.)                                                 | No                       | No                     |
| Immutability                        | 100% immutable value objects                                                           | Pure over mutable `Date` | Plugin-dependent       |
| Calendar App primitives             | Built-in (`startOfWeek`, `getWeeksInMonth`, `DateFormatter`, `isSameDay`, `isWeekend`) | Built-in                 | Partial                |
| Bundle duplication                  | **Zero** (shared with React Aria)                                                      | Extra dependency         | Extra dependency       |

> **No Lock-In Strategy:** `@ideasui/date-core` exports lightweight adapters (`fromISODate`, `toISODate`, `fromJSDate`, `toJSDate`, `coerceToCalendarDate`) so consumer apps passing ISO strings (`"2026-12-28"`) or native JS `Date` objects integrate in one line. Consumer apps that need rare exotic token parsing may still use `date-fns` independently without forcing it into IdeasUI packages.

---

## 3. Reusable Multi-Platform Architecture

```mermaid
flowchart TD
    ID["@internationalized/date (^3.12.2)"]
    DC["@ideasui/date-core\n(Zero DOM • Zero CSS • Web + React Native)"]
    CAL["@ideasui/calendar\n(Web UI — React Aria + tv())"]
    DP["@ideasui/date-picker\n(Web UI — reuses @ideasui/calendar + @ideasui/overlay)"]
    DRP["@ideasui/date-range-picker\n(Web UI — reuses @ideasui/calendar + @ideasui/overlay)"]
    RN["React Native Components\n(Future @ideasui/native-calendar / date-picker)"]
    APP["Separate Calendar App\n(Month / Week / Agenda / Events)"]

    ID --> DC
    DC --> CAL
    DC --> RN
    DC --> APP
    CAL --> DP
    CAL --> DRP
    CAL --> APP
```

### Allowed Dependency Direction (Strict DAG)

```
@ideasui/date-core          → @internationalized/date  (peer: react >= 18; NO react-dom, NO @ideasui/theme)
@ideasui/calendar           → @ideasui/date-core, @ideasui/theme, @ideasui/utils
@ideasui/date-picker        → @ideasui/date-core, @ideasui/calendar, @ideasui/overlay, @ideasui/theme, @ideasui/utils
@ideasui/date-range-picker  → @ideasui/date-core, @ideasui/calendar, @ideasui/overlay, @ideasui/theme, @ideasui/utils
@ideasui/react              → re-exports calendar, date-picker, date-range-picker
```

---

## 4. Directory Maps

### 4.1 `@ideasui/date-core` (Implemented in Phase 2)

```text
packages/core/date-core/
├── src/
│   ├── date-core.types.ts          ← Canonical types (CalendarDayCell, DateRange, DatePreset, DisabledDateRule)
│   ├── date-adapters.ts            ← fromISODate, toISODate, fromJSDate, toJSDate, coerceToCalendarDate
│   ├── date-format.ts              ← Bounded-cache DateFormatter, formatDate, formatRange, getWeekdayNames, getMonthNames
│   ├── date-calendar.ts            ← buildMonthMatrix, buildWeekDays, buildYearGrid, buildDecadeGrid, isDateDisabled, clampDate
│   ├── date-range.ts               ← normalizeRange, isDateInRange, isRangeStart, isRangeEnd, getDefaultPresets
│   ├── use-calendar-navigation.ts  ← DOM-free navigation hook (month/year/decade views, memoized matrix)
│   ├── use-date-selection.ts       ← DOM-free controlled/uncontrolled single-date hook
│   ├── use-range-selection.ts      ← DOM-free controlled/uncontrolled range + hover preview hook
│   └── index.ts                    ← Universal ESM barrel export (NO 'use client', NO DOM)
├── __tests__/
│   └── date-core.test.ts           ← Unit tests covering adapters, caching, DST, grids, ranges, hooks
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

### 4.2 `@ideasui/calendar` & `@ideasui/date-picker` (Web Phases)

```text
packages/components/calendar/
├── src/
│   ├── calendar.tsx                ← Root Calendar (single & range modes, view switcher)
│   ├── calendar-header.tsx         ← Prev/next buttons + month/year selector triggers
│   ├── calendar-grid.tsx           ← Weekday header row + 42-cell month matrix
│   ├── calendar-cell.tsx           ← Accessible day button (supports custom renderDay slot)
│   ├── calendar.types.ts
│   └── index.ts                    ← 'use client' barrel export

packages/components/date-picker/
├── src/
│   ├── date-picker.tsx             ← Root DatePicker (shorthand + compound dot-notation)
│   ├── date-picker-trigger.tsx     ← Field trigger + calendar icon + clear button
│   ├── date-picker-popover.tsx     ← Reuses @ideasui/overlay OverlayPositioner
│   ├── date-picker-presets.tsx     ← Optional quick preset list (Today, Tomorrow, Next Week)
│   ├── date-picker.types.ts
│   └── index.ts                    ← 'use client' barrel export
```

---

## 5. Slot Map & BEM Contract (`@ideasui/date-picker`)

| Sub-Component            | `data-slot`               | BEM Class                           | Notes                                   |
| ------------------------ | ------------------------- | ----------------------------------- | --------------------------------------- |
| `DatePicker`             | `date-picker`             | `.ideasui-date-picker`              | Root form field wrapper                 |
| `DatePicker.Label`       | `date-picker-label`       | `.ideasui-date-picker__label`       | Associated `<label>`                    |
| `DatePicker.Trigger`     | `date-picker-trigger`     | `.ideasui-date-picker__trigger`     | Input group + calendar trigger button   |
| `DatePicker.Input`       | `date-picker-input`       | `.ideasui-date-picker__input`       | Segmented accessible date input         |
| `DatePicker.ClearButton` | `date-picker-clear`       | `.ideasui-date-picker__clear`       | Optional clear action when value set    |
| `DatePicker.Popover`     | `date-picker-popover`     | `.ideasui-date-picker__popover`     | Floating popover via `@ideasui/overlay` |
| `DatePicker.Presets`     | `date-picker-presets`     | `.ideasui-date-picker__presets`     | Quick preset sidebar/list               |
| `DatePicker.Calendar`    | `date-picker-calendar`    | `.ideasui-calendar`                 | Reused `@ideasui/calendar` instance     |
| `DatePicker.Description` | `date-picker-description` | `.ideasui-date-picker__description` | Helper hint text                        |
| `DatePicker.Error`       | `date-picker-error`       | `.ideasui-date-picker__error`       | Validation message (`role="alert"`)     |

All shorthand components MUST expose both `classNames` and `slotProps`, spreading `{...slotProps?.<slot>}` **before** merged `className={cn(styles.<slot>(), classNames?.<slot>, slotProps?.<slot>?.className, className)}`.

---

## 6. Performance Guarantees (`@ideasui/date-core`)

1. **Bounded `DateFormatter` Cache (64 entries FIFO):** Creating `Intl.DateTimeFormat` instances is expensive on React Native (Hermes) and mobile Safari. Caching by `locale + serialized options` eliminates repeated instantiation across 42-cell month grids and virtualized scrolling calendars.
2. **Zero DOM / Zero `react-dom`:** Cleanly importable in React Native, Expo, Next.js Server Components, and Node.
3. **Memoized Matrices & Weekday Labels:** `useCalendarNavigation` memoizes `buildMonthMatrix` and `getWeekdayNames` so parent re-renders never rebuild 42 cell objects.
4. **Stable Callback Refs in Hooks:** `useDateSelection` and `useRangeSelection` store `onChange` in a ref so inline callbacks never trigger re-subscriptions or invalidate memoized day-cell handlers.
5. **Immutable Calendar Math:** All calculations operate on `CalendarDate` (year/month/day integers — no timezone shift or accidental mutation bugs).
6. **`sideEffects: false`:** Full tree-shaking on Web (Vite / Webpack / Turbopack) and mobile (Metro).

---

## 7. Public API Examples

### 7.1 React Native / Custom UI (using `@ideasui/date-core` directly)

```tsx
import {
  buildMonthMatrix,
  formatMonthYear,
  getWeekdayNames,
  useCalendarNavigation,
  useDateSelection,
} from '@ideasui/date-core';

export function NativeMonthCalendar({ locale = 'en-US' }: { locale?: string }) {
  const nav = useCalendarNavigation({ locale, firstDayOfWeek: 'mon' });
  const selection = useDateSelection({
    onChange: (date) => console.log('Selected:', date?.toString()),
  });

  const weekdays = getWeekdayNames(locale, 'short', 'mon');
  // Render nav.weeks (readonly CalendarDayCell[][]) with <View>, <Text>, and <Pressable>
  // Use formatMonthYear(nav.focusedDate, locale) for header title
  // Call selection.selectDate(cell.date) on press
  return { weekdays, weeks: nav.weeks, label: formatMonthYear(nav.focusedDate, locale) };
}
```

### 7.2 Separate Calendar App (custom events & range selection)

```tsx
import {
  isDateInRange,
  isRangeEnd,
  isRangeStart,
  useCalendarNavigation,
  useRangeSelection,
} from '@ideasui/date-core';

const nav = useCalendarNavigation({ locale: 'en-IN', firstDayOfWeek: 'sun' });
const range = useRangeSelection({ onChange: (next) => console.log(next) });
// For each cell in nav.weeks: check isDateInRange, isRangeStart, isRangeEnd
// Attach your Calendar App's own event dots/chips per cell.key (ISO YYYY-MM-DD)
```

### 7.3 Web `@ideasui/date-picker` (Phase 4 target API)

```tsx
import { DatePicker } from '@ideasui/react';
import { getDefaultPresets } from '@ideasui/date-core';

<DatePicker
  label="Departure date"
  description="Select a travel date"
  granularity="day"
  isRequired
  presets={getDefaultPresets()}
  onChange={(date) => console.log(date)}
/>;
```

---

## 8. Accessibility (WCAG 2.1 AA)

- Web components built on `react-aria-components` (`DatePicker`, `DateField`, `Calendar`, `RangeCalendar`).
- Full keyboard navigation: `ArrowLeft`/`ArrowRight` (mirrored in RTL), `ArrowUp`/`ArrowDown`, `PageUp`/`PageDown` (prev/next month, `Shift` for year), `Home`/`End`, `Enter`/`Space`, `Escape` (respects `isKeyboardDismissDisabled`).
- Complete form parity: `isRequired`, `isDisabled`, `isReadOnly`, `isInvalid`, `errorMessage`, `description`.
- Semantic OKLCH tokens only (no raw Tailwind palette colors, no `dark:` prefix).
- Zero `vitest-axe` violations in automated tests.

---

## 9. Phased Implementation Roadmap

1. **Phase 1 — TRD Docs** _(current)_: `component-docs/date-picker.md`
2. **Phase 2 — Universal Engine** _(current)_: `packages/core/date-core/` (`@ideasui/date-core`) with full unit tests, build, and README
3. **Phase 3 — Web Calendar**: `packages/components/calendar/` + recipe/CSS + docs + stories
4. **Phase 4 — Web DatePicker**: `packages/components/date-picker/` reusing `@ideasui/calendar` + `@ideasui/overlay` + `@ideasui/date-core`
5. **Phase 5 — Web DateRangePicker**: `packages/components/date-range-picker/` reusing the same primitives
6. **Phase 6 — React Native & Separate Calendar App**: Consume `@ideasui/date-core` directly with zero web dependencies
