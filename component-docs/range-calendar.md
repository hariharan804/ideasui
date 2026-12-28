# RangeCalendar — TRD (Technical Reference Document)

> **Release Tier:** **Pro / Future** — Design specification only. Do **not** implement or publish until scheduled for the Pro release.

## 1. Overview

The **`@ideasui/range-calendar`** component is the standalone inline calendar grid for selecting **start → end date ranges** with live hover preview, single- or multi-month layouts, and full constraint support. It powers `@ideasui/date-range-picker` and can be embedded directly in booking engines, analytics filters, and hotel/travel flows.

- **Package:** `@ideasui/range-calendar` (`packages/components/range-calendar/`)
- **Re-exported by:** `@ideasui/react` _(or Pro entrypoint)_
- **Category:** Data Display / Forms & Inputs
- **Theme Recipe:** `packages/core/theme/src/recipes/range-calendar/` (`range-calendar.ts`, `range-calendar.css`)
- **Core Dependency:** `@ideasui/date-core` (`useRangeSelection`, `useCalendarNavigation`, `normalizeRange`, `isDateInRange`, `isRangeStart`, `isRangeEnd`)

---

## 2. Architecture & Dependency Direction (Strict DAG)

```mermaid
flowchart TD
    ID["@internationalized/date (^3.12.2)"]
    DC["@ideasui/date-core\n(Zero DOM • useRangeSelection • normalizeRange)"]
    RC["@ideasui/range-calendar\n(Inline 1/2/3-Month Range Grid)"]
    DRP["@ideasui/date-range-picker\n(Popover Wrapper)"]
    RN["React Native RangeCalendar\n(Future — consumes date-core)"]

    ID --> DC
    DC --> RC
    RC --> DRP
    DC --> RN
```

---

## 3. Directory Map

```text
packages/components/range-calendar/
├── src/
│   ├── range-calendar.tsx              ← Root RangeCalendar (forwardRef, displayName: IdeasUI.RangeCalendar)
│   ├── range-calendar-month.tsx        ← Memoized single-month slice inside multi-month layout
│   ├── range-calendar-header.tsx       ← Shared prev/next arrows spanning outer edges + per-month titles
│   ├── range-calendar.types.ts         ← Public interfaces & JSDoc
│   └── index.ts                        ← 'use client' barrel export
├── __tests__/
│   └── range-calendar.test.tsx         ← Vitest + RTL + vitest-axe
├── stories/
│   └── range-calendar.stories.tsx
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

---

## 4. Props API

| Prop                                      | Type                                                                   | Default      | Description                                                                  |
| ----------------------------------------- | ---------------------------------------------------------------------- | ------------ | ---------------------------------------------------------------------------- |
| `value` / `defaultValue`                  | `DateRange \| null`                                                    | —            | Controlled / uncontrolled `{ start: CalendarDate; end: CalendarDate }`.      |
| `onChange`                                | `(range: DateRange \| null) => void`                                   | —            | Fired once a complete range is selected (auto-normalized so `start <= end`). |
| `visibleMonths`                           | `1 \| 2 \| 3`                                                          | `2`          | Number of consecutive months displayed side by side.                         |
| `focusedDate` / `defaultFocusedDate`      | `DateInput`                                                            | today        | Controls the first visible month.                                            |
| `onFocusChange`                           | `(date: CalendarDate) => void`                                         | —            | Fired on prev/next navigation.                                               |
| `pageBehavior`                            | `'single' \| 'visible'`                                                | `'single'`   | Moves by 1 month or by `visibleMonths` when clicking prev/next.              |
| `minValue` / `maxValue`                   | `DateInput`                                                            | —            | Inclusive selectable bounds.                                                 |
| `minSpanDays` / `maxSpanDays`             | `number`                                                               | —            | Constrains selectable range length.                                          |
| `allowsNonContiguousRanges`               | `boolean`                                                              | `false`      | Allows ranges to span across unavailable dates.                              |
| `unavailableRanges` / `isDateUnavailable` | —                                                                      | —            | Blocked dates/ranges.                                                        |
| `fixedWeeks`                              | `boolean`                                                              | `true`       | Always renders 6 rows per month so side-by-side months align at the bottom.  |
| `locale` / `firstDayOfWeek`               | `string` / `FirstDayOfWeek`                                            | `'en-US'`    | Localized month titles, weekdays, and weekend rules.                         |
| `renderDay`                               | `(cell, state: { isStart; isEnd; isInRange; isPreview }) => ReactNode` | —            | Custom cell slot (e.g., nightly prices, availability heatmaps).              |
| `variant`                                 | `'bordered' \| 'surface' \| 'shadow' \| 'flat'`                        | `'bordered'` | Container surface variant.                                                   |
| `size`                                    | `'sm' \| 'md' \| 'lg'`                                                 | `'md'`       | Scales month headers, weekdays, and cells.                                   |
| `isDisabled` / `isReadOnly`               | `boolean`                                                              | `false`      | Interaction guards.                                                          |
| `classNames` / `slotProps`                | object                                                                 | —            | Granular slot customization.                                                 |

---

## 5. Range Visual Anatomy & CSS Rules

Each cell exposes clean mutually-friendly `data-*` attributes so start/end caps and middle range tracks stay crisp in **both LTR and RTL**:

- `data-in-range="true"` → `bg-primary-subtle text-primary rounded-none`
- `data-range-start="true"` → `bg-primary text-on-primary rounded-s-lg rounded-e-none`
- `data-range-end="true"` → `bg-primary text-on-primary rounded-e-lg rounded-s-none`
- `data-range-single="true"` _(start === end)_ → `bg-primary text-on-primary rounded-lg`
- `data-preview="true"` → subtle dashed/soft highlight while choosing end date
- `not-data-[selected=true]:` scoping on `outside` and `weekend` text colors to prevent Tailwind v4 alphabetical attribute overrides (ensures crisp `text-on-primary` on weekend start/end caps).
- Logical rounding (`rounded-s-lg` / `rounded-e-lg`) mirrors automatically under `dir="rtl"`.

---

## 6. Performance Guarantees

1. **Zero per-cell range allocation** — derive `normalizedStartMs` / `normalizedEndMs` (or integer `YYYYMMDD` keys via `year * 10000 + month * 100 + day`) once per render, turning range checks into $O(1)$ integer comparisons across all 84–126 visible cells!
2. **Throttled hover preview** — guard `setHoveredDate` so hovering the same day cell is a no-op (avoids redundant 84-cell re-renders).
3. **Clear hover preview at grid wrapper** — never clear on individual cell `onMouseLeave` (prevents flicker between days).
4. **Shared `date-core` LRU caches** — reuses cached `DateFormatter` and frozen weekday/month arrays.
5. **Fixed `h-` / `w-`** on multi-month wrapper — prevents `ResizeObserver` shifts during month paging or hover previews.

---

## 7. Accessibility (WCAG 2.1 AA)

- Each visible month renders a valid `role="grid"` → `role="row"` (`display: contents`) → `role="gridcell"` → `<button>` tree with `aria-label` matching the month/year.
- Range endpoint buttons expose `aria-pressed`, plus screen-reader range status (`"Selected range: Dec 10 to Dec 18, 2026"` via `aria-live="polite"`).
- Full keyboard navigation: arrow keys cross month boundaries seamlessly; `Escape` cancels an in-progress anchor selection.
- Zero `vitest-axe` violations.

---

## 8. Planned Showcases & MDX Path

Path: `apps/docs/content/react/components/(data-display)/range-calendar.mdx`

- `range-calendar-default` — Dual-month inline booking calendar with night count chip.
- `range-calendar-single-month` — Compact single-month mobile layout.
- `range-calendar-page-behavior` — `single` vs `visible` paging comparison.
- `range-calendar-constraints` — `minSpanDays`, `maxSpanDays`, and blocked blackout dates.
- `range-calendar-custom-day` — Hotel pricing per night via `renderDay`.
- `range-calendar-rtl` — Mirrored RTL range track (`rounded-s-lg` / `rounded-e-lg`).
