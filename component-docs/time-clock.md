# TimeClock — TRD (Technical Reference Document)

## 1. Overview

The **`@ideasui/time-clock`** component is an inline, tactile **analog radial clock face** (Material / kiosk / mobile-inspired) paired with an optional digital readout for selecting hours and minutes via click, drag, or keyboard. It powers `@ideasui/time-clock-picker` and complements `@ideasui/time-picker`'s scrollable column listbox.

- **Package:** `@ideasui/time-clock` (`packages/components/time-clock/`)
- **Re-exported by:** `@ideasui/react`
- **Dependencies:** `@ideasui/date-core`, `@ideasui/theme`, `@ideasui/utils`
- **Category:** Data Display
- **Theme Recipe:** `packages/core/theme/src/recipes/time-clock/` (`time-clock.ts`, `time-clock.css`)
- **MDX Docs:** `apps/docs/content/react/components/(data-display)/time-clock.mdx`
- **Primary Exports:** `TimeClock`, `formatClockISO`, `formatClockTime`, `parseClockTime` (plus types `TimeClockClassNames`, `TimeClockInput`, `TimeClockProps`, `TimeClockSize`, `TimeClockSlotProps`, `TimeClockValue`, `TimeClockVariant`, `TimeClockView`)

---

## 2. When to Use `TimeClock` vs `TimeClockPicker` vs `TimePicker`

| Use Case                                          | Recommended Component                           |
| ------------------------------------------------- | ----------------------------------------------- |
| Dense enterprise forms / tables / slot booking    | `@ideasui/time-picker` (scrollable columns)     |
| Form field with floating analog clock popover     | `@ideasui/time-clock-picker` (trigger + dialog) |
| Inline kiosk / tablet / touch-first scheduling UI | **`@ideasui/time-clock`** (radial dial)         |
| Alarm, timer, check-in, or event-detail drawers   | **`@ideasui/time-clock`**                       |

---

## 3. Architecture & Dependency Direction (Strict DAG)

```mermaid
flowchart TD
    DC["@ideasui/date-core\n(Shared TimeValue & pure time helpers)"]
    TC["@ideasui/time-clock\n(Digital Header + SVG Dial + Pointer Drag + Keyboard)"]
    TCP["@ideasui/time-clock-picker\n(Form Trigger + OverlayPositioner wrapping TimeClock)"]

    DC --> TC
    TC --> TCP
```

- **Zero external canvas/chart deps** — rendered with lightweight SVG geometry (`<circle>`, `<line>`, dial numbers positioned with precomputed `sin`/`cos` constants).
- **Semantic OKLCH tokens** — uses `bg-surface`, `bg-surface-subtle`, `bg-primary`, `text-on-primary`, `border-border-base`, `text-content-primary` (no hardcoded hex/RGB, no `dark:` prefix).

---

## 4. Directory Map

```text
packages/components/time-clock/
├── src/
│   ├── time-clock.tsx            ← Root TimeClock (forwardRef, displayName: IdeasUI.TimeClock)
│   ├── time-clock-header.tsx     ← Interactive digital HH : MM + AM/PM toggle segments
│   ├── time-clock-dial.tsx       ← Pointer-draggable SVG radial clock face (12h / 24h dual ring)
│   ├── time-clock-geometry.ts    ← Pure angle ↔ hour/minute math & format/parse helpers
│   ├── time-clock.types.ts       ← Public TypeScript types & JSDoc
│   └── index.ts                  ← 'use client' barrel export
├── __tests__/
│   └── time-clock.test.tsx       ← Vitest + RTL + vitest-axe
├── stories/
│   └── time-clock.stories.tsx
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

---

## 5. Props API

| Prop                        | Type                                            | Default        | Description                                                                                                                                                     |
| --------------------------- | ----------------------------------------------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value` / `defaultValue`    | `TimeClockInput \| null`                        | `'09:00'`      | Controlled / uncontrolled time (`TimeClockValue` or `'HH:mm'` / `'HH:mm:ss'`).                                                                                  |
| `onChange`                  | `(value: TimeClockValue) => void`               | —              | Fired whenever hour, minute, or AM/PM changes.                                                                                                                  |
| `onComplete`                | `(value: TimeClockValue) => void`               | —              | Fired when pointer drag/click completes on the minute dial (ideal for closing drawers).                                                                         |
| `view` / `defaultView`      | `'hour' \| 'minute'`                            | `'hour'`       | Controlled / uncontrolled active dial ring.                                                                                                                     |
| `onViewChange`              | `(view: TimeClockView) => void`                 | —              | Fired when switching between hour & minute faces.                                                                                                               |
| `autoAdvance`               | `boolean`                                       | `true`         | Automatically transitions from `'hour'` → `'minute'` after selecting an hour.                                                                                   |
| `hourCycle`                 | `12 \| 24`                                      | `12`           | 12h single ring with AM/PM toggle, or 24h dual concentric ring (`00–11` inner, `12–23` outer).                                                                  |
| `minuteStep`                | `number`                                        | `5`            | Minute snap step (`1`, `5`, `10`, `15`, `30`).                                                                                                                  |
| `minTime` / `maxTime`       | `TimeClockInput`                                | —              | Inclusive minimum / maximum selectable time.                                                                                                                    |
| `showHeader`                | `boolean`                                       | `true`         | Shows digital `HH:MM` + AM/PM clickable header above the dial.                                                                                                  |
| `showNowButton`             | `boolean`                                       | `false`        | Shows a quick _Now_ button below the dial.                                                                                                                      |
| `variant`                   | `'bordered' \| 'surface' \| 'shadow' \| 'flat'` | `'bordered'`   | Container surface variant.                                                                                                                                      |
| `size`                      | `'sm' \| 'md' \| 'lg'`                          | `'md'`         | Dial diameter preset: `sm` (`200px`), `md` (`240px`), `lg` (`288px`).                                                                                           |
| `isDisabled` / `isReadOnly` | `boolean`                                       | `false`        | Interaction guards.                                                                                                                                             |
| `aria-label`                | `string`                                        | `'Time clock'` | Accessible label for the clock picker.                                                                                                                          |
| `classNames`                | `TimeClockClassNames`                           | —              | Slot overrides (`base`, `header`, `segments`, `segment`, `colon`, `periodGroup`, `periodButton`, `dial`, `hand`, `number`, `footer`, `nowButton`, `viewLabel`). |
| `slotProps`                 | `TimeClockSlotProps`                            | —              | HTML attribute overrides (`base`, `header`, `dial`, `footer`, `nowButton`).                                                                                     |
| `className`                 | `string`                                        | —              | Custom root class name.                                                                                                                                         |

---

## 6. Slot Map & BEM Contract

| Slot                  | `data-slot`          | BEM Class                      |
| --------------------- | -------------------- | ------------------------------ |
| Root                  | `time-clock`         | `.ideasui-time-clock`          |
| Header                | `time-clock-header`  | `.ideasui-time-clock__header`  |
| Hour / Minute Segment | `time-clock-segment` | `.ideasui-time-clock__segment` |
| AM / PM Period Group  | `time-clock-period`  | `.ideasui-time-clock__period`  |
| Dial Container        | `time-clock-dial`    | `.ideasui-time-clock__dial`    |
| Clock Hand            | _(no `data-slot`)_   | `.ideasui-time-clock__hand`    |
| Dial Number           | `time-clock-number`  | `.ideasui-time-clock__number`  |
| Footer                | `time-clock-footer`  | `.ideasui-time-clock__footer`  |

> Recipe `time-clock.ts` also exposes slots `segments`, `colon`, `periodButton`, `nowButton`, and `viewLabel` for `classNames` targeting.

---

## 7. Accessibility (WCAG 2.1 AA)

- Interactive digital header segments use native `<button>` elements with `aria-pressed` and accessible labels.
- Dial face exposes keyboard-operable `role="slider"` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, and `aria-valuetext`.
- Arrow keys adjust hour/minute by step; `Tab` moves between header segments, AM/PM toggle, and dial; `Enter` advances view or completes selection.
- Passes `vitest-axe` with zero violations.

---

## 8. Showcases (`apps/docs/showcase/time-clock/`)

- `default.tsx` — 12-hour interactive analog + digital clock.
- `twenty-four-hour.tsx` — 24-hour dual-ring clock (`00–11` / `12–23`).
- `minute-step.tsx` — Minute snapping step comparison.
- `constraints.tsx` — Business hours with disabled dial stops.
- `sizes-variants.tsx` — `sm`, `md`, `lg` + `bordered`, `surface`, `shadow`, `flat`.
- `in-drawer.tsx` — Mobile-style picker inside `@ideasui/drawer`.
- `rtl.tsx` — Mirrored header alignment under `dir="rtl"`.
