# DateRangePicker — TRD (Technical Reference Document)

> **Release Tier:** **Pro / Future** — Design specification only. Do **not** implement or publish until scheduled for the Pro release.

## 1. Overview

The **`@ideasui/date-range-picker`** component provides an accessible, dual-month floating date-range picker built on top of **`@ideasui/range-calendar`**, **`@ideasui/date-core`**, and **`@ideasui/overlay`**.

- **Package:** `@ideasui/date-range-picker` (`packages/components/date-range-picker/`)
- **Re-exported by:** `@ideasui/react` _(or Pro entrypoint)_
- **Category:** Forms & Inputs
- **Theme Recipe:** `packages/core/theme/src/recipes/date-range-picker/` (`date-range-picker.ts`, `date-range-picker.css`)
- **Core Dependencies:** `@ideasui/date-core`, `@ideasui/range-calendar`, `@ideasui/overlay`, `@ideasui/theme`, `@ideasui/utils`

---

## 2. Architecture & Dependency Direction (Strict DAG)

```mermaid
flowchart TD
    DC["@ideasui/date-core\n(useRangeSelection, normalizeRange, formatRange, getDefaultRangePresets)"]
    RC["@ideasui/range-calendar\n(Dual-month & single-month range grid)"]
    OV["@ideasui/overlay\n(OverlayPositioner — React Aria Popover)"]
    DRP["@ideasui/date-range-picker\n(Trigger + Presets + Popover + Form field)"]

    DC --> RC
    DC --> DRP
    RC --> DRP
    OV --> DRP
```

### Already Implemented in `@ideasui/date-core`

- `useRangeSelection()` — controlled/uncontrolled start/end selection with reversed hover preview normalization.
- `normalizeRange(start, end)` — guarantees `start <= end`.
- `isDateInRange`, `isRangeStart`, `isRangeEnd` — fast boundary checks.
- `formatRange(range, locale, options)` — native `Intl.DateTimeFormat.prototype.formatRange`.
- `getDefaultRangePresets(referenceDate)` — _Today_, _Last 7 days_, _Last 30 days_, _This month_.

---

## 3. Directory Map

```text
packages/components/date-range-picker/
├── src/
│   ├── date-range-picker.tsx          ← Root component (forwardRef, displayName: IdeasUI.DateRangePicker)
│   ├── date-range-picker-slots.tsx    ← Label, Trigger (start – end readout), Clear, Meta
│   ├── date-range-picker-presets.tsx  ← Scrollable presets sidebar (max-sm horizontal strip)
│   ├── date-range-picker.types.ts     ← Public types & JSDoc
│   └── index.ts                       ← 'use client' barrel export
├── __tests__/
│   └── date-range-picker.test.tsx     ← Vitest + RTL + vitest-axe
├── stories/
│   └── date-range-picker.stories.tsx
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

---

## 4. Props API

| Prop                                                     | Type                                             | Default          | Description                                                                                      |
| -------------------------------------------------------- | ------------------------------------------------ | ---------------- | ------------------------------------------------------------------------------------------------ |
| `id` / `name`                                            | `string`                                         | auto             | Emits `<input name="{name}-start">` and `<input name="{name}-end">` hidden ISO inputs for forms. |
| `label` / `description` / `errorMessage`                 | `ReactNode`                                      | —                | Standard form field metadata.                                                                    |
| `value` / `defaultValue`                                 | `DateRange \| null`                              | —                | Controlled / uncontrolled `{ start: CalendarDate; end: CalendarDate }`.                          |
| `onChange`                                               | `(range: DateRange \| null) => void`             | —                | Fired when both start & end are selected or cleared.                                             |
| `visibleMonths`                                          | `1 \| 2`                                         | `2`              | Shows 2 side-by-side months on desktop (`max-sm:` stacks cleanly to 1 month).                    |
| `presets`                                                | `readonly DatePreset<DateRange>[]`               | —                | Custom range shortcuts (e.g., _Last quarter_, _YTD_).                                            |
| `showPresets`                                            | `boolean`                                        | `false`          | Enables built-in range presets via `getDefaultRangePresets()`.                                   |
| `minValue` / `maxValue`                                  | `DateInput`                                      | —                | Inclusive selectable bounds.                                                                     |
| `minSpanDays` / `maxSpanDays`                            | `number`                                         | —                | Optional minimum/maximum trip or report length.                                                  |
| `unavailableRanges` / `isDateUnavailable`                | —                                                | —                | Blocked intervals/dates; optional `allowsNonContiguousRanges`.                                   |
| `variant`                                                | `'outline' \| 'filled' \| 'flushed' \| 'shadow'` | `'outline'`      | Matches `InputField` / `DatePicker` border language.                                             |
| `size`                                                   | `'sm' \| 'md' \| 'lg'`                           | `'md'`           | Scales trigger **and** popover calendars.                                                        |
| `fullWidth`                                              | `boolean`                                        | `true`           | Full container width vs auto width for filter toolbars.                                          |
| `icon` / `iconPosition` / `clearIcon`                    | `ReactNode` / `'start' \| 'end'`                 | `'end'`          | Parity with `@ideasui/date-picker`.                                                              |
| `isClearable`                                            | `boolean`                                        | `true`           | Shows clear button when a range is selected.                                                     |
| `shouldCloseOnSelect`                                    | `boolean`                                        | `true`           | Closes popover only after the **end** date is chosen.                                            |
| `isRequired` / `isDisabled` / `isReadOnly` / `isInvalid` | `boolean`                                        | `false`          | Full form state parity.                                                                          |
| `isDismissable` / `isKeyboardDismissDisabled`            | `boolean`                                        | `true` / `false` | Standard overlay dismissal control.                                                              |
| `locale` / `firstDayOfWeek` / `formatOptions`            | —                                                | `'en-US'`        | Passed straight to `@ideasui/date-core`.                                                         |
| `classNames` / `slotProps`                               | object                                           | —                | Granular slot customization (`{...slotProps?.<slot>}` before merged `className`).                |

---

## 5. Slot Map & BEM Contract

| Slot            | `data-slot`                         | BEM Class                                     |
| --------------- | ----------------------------------- | --------------------------------------------- |
| Root            | `date-range-picker`                 | `.ideasui-date-range-picker`                  |
| Label           | `date-range-picker-label`           | `.ideasui-date-range-picker__label`           |
| Trigger Wrapper | `date-range-picker-trigger-wrapper` | `.ideasui-date-range-picker__trigger-wrapper` |
| Trigger Button  | `date-range-picker-trigger`         | `.ideasui-date-range-picker__trigger`         |
| Value Readout   | `date-range-picker-value`           | `.ideasui-date-range-picker__value`           |
| Clear Button    | `date-range-picker-clear`           | `.ideasui-date-range-picker__clear`           |
| Popover         | `date-range-picker-popover`         | `.ideasui-date-range-picker__popover`         |
| Presets         | `date-range-picker-presets`         | `.ideasui-date-range-picker__presets`         |
| Calendar        | `date-range-picker-calendar`        | `.ideasui-range-calendar`                     |
| Footer          | `date-range-picker-footer`          | `.ideasui-date-range-picker__footer`          |

---

## 6. Key UX & CSS Guardrails

1. **Zero closed-popover work** — mount `RangeCalendar` and presets strictly inside `AriaPopover`.
2. **Pre-defined desktop layout with `max-sm:` mobile overrides** — prevents precompiled CSS (e.g., Fumadocs) from overriding `sm:flex-col` on the presets panel.
3. **Scrollable wrapped presets** — `w-44 max-h-[340px] overflow-y-auto break-words whitespace-normal max-sm:flex-row max-sm:overflow-x-auto`.
4. **Live hover range preview** — highlight intermediate days smoothly between anchor and hovered date without changing cell dimensions (0px CLS).
5. **Contrast scoping** — use `not-data-[selected=true]:` on weekend/outside/today styles so range endpoint caps always show crisp `text-on-primary`.
6. **Footer summary + Apply/Cancel option** — optional `showApplyButton` mode for heavy analytics dashboards where selecting a range shouldn't fire queries until confirmed.

---

## 7. Planned Showcases & MDX Path

Path: `apps/docs/content/react/components/(inputs)/date-range-picker.mdx`

- `date-range-picker-default` — Booking check-in / check-out flow.
- `date-range-picker-presets` — Analytics report picker (_Today_, _Last 7 days_, _Last 30 days_, _This month_, _YTD_).
- `date-range-picker-single-month` — Compact `visibleMonths={1}` mode.
- `date-range-picker-constraints` — `minSpanDays` / `maxSpanDays` + blocked holidays.
- `date-range-picker-variants-sizes` — `outline`, `filled`, `shadow`, `flushed` + `sm`/`md`/`lg`.
- `date-range-picker-apply-cancel` — Deferred commit pattern for dashboards.
- `date-range-picker-rtl` — Arabic (`dir="rtl"`, `locale="ar-SA"`) mirrored dual-month picker.

---

## 8. Accessibility (WCAG 2.1 AA)

- Reuses `@ideasui/range-calendar` ARIA grid semantics and announces selected range span via `aria-live="polite"`.
- Keyboard support for `Enter`/`Space` anchor+end selection, arrow traversal across month boundaries, and `Escape` dismissal.
- Zero `vitest-axe` violations.
