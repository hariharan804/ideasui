# TimeClockPicker — TRD (Technical Reference Document)

## 1. Overview

The **`@ideasui/time-clock-picker`** component is an inline, tactile **analog radial clock face** (Material / kiosk / mobile-inspired) paired with an optional digital readout for selecting hours and minutes via click, drag, or keyboard. It complements `@ideasui/time-picker`'s scrollable column listbox.

- **Package:** `@ideasui/time-clock-picker` (`packages/components/time-clock-picker/`)
- **Re-exported by:** `@ideasui/react`
- **Category:** Forms & Inputs / Data Display
- **Theme Recipe:** `packages/core/theme/src/recipes/time-clock-picker/` (`time-clock-picker.ts`, `time-clock-picker.css`)
- **Shared Logic:** Reuses `TimeValue`, `TimeInput`, `parseTimeInput`, `formatTimeDisplay`, `formatTimeISO`, `isTimeDisabled`, `to24Hour`, `padTwo` (extract shared time utils to `@ideasui/date-core` or a tiny internal helper when implementing so zero logic is duplicated between `time-picker` and `time-clock-picker`!).

---

## 2. When to Use `TimeClockPicker` vs `TimePicker`

| Use Case                                          | Recommended Component                          |
| ------------------------------------------------- | ---------------------------------------------- |
| Dense enterprise forms / tables / slot booking    | `@ideasui/time-picker` (scrollable columns)    |
| Inline kiosk / tablet / touch-first scheduling UI | **`@ideasui/time-clock-picker`** (radial dial) |
| Alarm, timer, check-in, or event-detail drawers   | **`@ideasui/time-clock-picker`**               |

---

## 3. Architecture & Dependency Direction (Strict DAG)

```mermaid
flowchart TD
    DC["@ideasui/date-core\n(Optional shared TimeValue & pure time helpers)"]
    TC["@ideasui/time-clock-picker\n(Digital Header + SVG Dial + Pointer Drag + Keyboard)"]
    TP["@ideasui/time-picker\n(Column Listbox Popover)"]

    DC --> TC
    DC --> TP
```

- **Zero external canvas/chart deps** — rendered with lightweight, crisp, theme-aware SVG geometry (`<circle>`, `<line>`, dial numbers positioned with precomputed `sin`/`cos` constants).
- **Semantic OKLCH tokens** — uses `bg-surface`, `bg-surface-subtle`, `bg-primary`, `text-on-primary`, `border-border-base`, `text-content-primary` (zero hardcoded hex/RGB, zero `dark:` prefix).

---

## 4. Directory Map

```text
packages/components/time-clock-picker/
├── src/
│   ├── time-clock-picker.tsx           ← Root TimeClockPicker (forwardRef, displayName: IdeasUI.TimeClockPicker)
│   ├── time-clock-picker-header.tsx    ← Interactive digital HH : MM + AM/PM toggle segments
│   ├── time-clock-picker-dial.tsx      ← Pointer-draggable SVG radial clock face (12h single ring / 24h dual ring)
│   ├── time-clock-picker-geometry.ts   ← Pure angle ↔ hour/minute math (precomputed positions, zero DOM)
│   ├── time-clock-picker.types.ts      ← Public TypeScript types & JSDoc
│   └── index.ts                        ← 'use client' barrel export
├── __tests__/
│   └── time-clock-picker.test.tsx      ← Vitest + RTL + vitest-axe
├── stories/
│   └── time-clock-picker.stories.tsx
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

---

## 5. Props API

| Prop                        | Type                                            | Default      | Description                                                                                                    |
| --------------------------- | ----------------------------------------------- | ------------ | -------------------------------------------------------------------------------------------------------------- |
| `value` / `defaultValue`    | `TimeInput \| null`                             | `09:00`      | Controlled / uncontrolled time (`TimeValue` or `'HH:mm'`).                                                     |
| `onChange`                  | `(value: TimeValue) => void`                    | —            | Fired on pointer click/drag or keyboard step.                                                                  |
| `onComplete`                | `(value: TimeValue) => void`                    | —            | Optional callback fired when pointer releases after minute selection (ideal for auto-closing drawers/dialogs). |
| `view` / `defaultView`      | `'hour' \| 'minute'`                            | `'hour'`     | Controlled / uncontrolled active dial ring.                                                                    |
| `onViewChange`              | `(view: 'hour' \| 'minute') => void`            | —            | Fired when switching between hour & minute faces.                                                              |
| `autoAdvance`               | `boolean`                                       | `true`       | Automatically transitions from `'hour'` → `'minute'` after releasing the hour selection.                       |
| `hourCycle`                 | `12 \| 24`                                      | `12`         | 12h single ring with AM/PM toggle, or 24h dual concentric ring (`00–11` inner, `12–23` outer).                 |
| `minuteStep`                | `number`                                        | `5`          | Snaps dial drag angles to nearest step (`1`, `5`, `10`, `15`, `30`).                                           |
| `minTime` / `maxTime`       | `TimeInput`                                     | —            | Disables out-of-range dial stops and prevents dragging onto them.                                              |
| `showHeader`                | `boolean`                                       | `true`       | Shows digital `HH:MM` + AM/PM clickable header above the dial.                                                 |
| `showNowButton`             | `boolean`                                       | `false`      | Optional quick _Now_ button below the dial.                                                                    |
| `variant`                   | `'bordered' \| 'surface' \| 'shadow' \| 'flat'` | `'bordered'` | Container surface variant.                                                                                     |
| `size`                      | `'sm' \| 'md' \| 'lg'`                          | `'md'`       | Dial diameter: `sm` (`200px`), `md` (`240px`), `lg` (`288px`).                                                 |
| `isDisabled` / `isReadOnly` | `boolean`                                       | `false`      | Interaction guards.                                                                                            |
| `classNames` / `slotProps`  | object                                          | —            | Granular slot overrides (`base`, `header`, `segment`, `periodToggle`, `dial`, `hand`, `number`).               |

---

## 6. Slot Map & BEM Contract

| Slot                  | `data-slot`                 | BEM Class                             |
| --------------------- | --------------------------- | ------------------------------------- |
| Root                  | `time-clock-picker`         | `.ideasui-time-clock-picker`          |
| Header                | `time-clock-picker-header`  | `.ideasui-time-clock-picker__header`  |
| Hour / Minute Segment | `time-clock-picker-segment` | `.ideasui-time-clock-picker__segment` |
| AM / PM Toggle        | `time-clock-picker-period`  | `.ideasui-time-clock-picker__period`  |
| Dial Container        | `time-clock-picker-dial`    | `.ideasui-time-clock-picker__dial`    |
| Clock Hand            | `time-clock-picker-hand`    | `.ideasui-time-clock-picker__hand`    |
| Dial Number           | `time-clock-picker-number`  | `.ideasui-time-clock-picker__number`  |
| Footer                | `time-clock-picker-footer`  | `.ideasui-time-clock-picker__footer`  |

---

## 7. Pointer Drag, Math & Performance Guarantees

1. **Precomputed static dial coordinates** — compute the 12 outer / 12 inner label `(x, y)` coordinates once as module constants (never calling `Math.sin`/`Math.cos` during drag frames).
2. **`setPointerCapture` for smooth drag** — works identically for mouse, trackpad, stylus, and mobile touch without losing tracking outside the dial circle.
3. **`touch-action: none`** on the dial face so dragging minutes on mobile never scrolls the page vertically.
4. **Update via `atan2` snapped to `minuteStep`** — for 24h dual ring, distinguish inner (`0–11`) vs outer (`12–23`) by radial distance threshold (`r < INNER_OUTER_SPLIT_RATIO * radius`).
5. **Deduplicate commits while dragging** — only fire `onChange` when the snapped `(hour, minute)` actually changes (avoids 60+ duplicate React state updates per second).
6. **Zero animation flash** — disable hand rotation transition **while dragging** (`data-dragging="true"` → `transition-none`), and use smooth short easing only on discrete clicks/switches (honoring `prefers-reduced-motion`).
7. **24h / minute dot precision** — when `minute % 5 !== 0` (e.g., `minuteStep={1}`), show a subtle centered dot inside the hand thumb instead of hiding selection.

---

## 8. Accessibility (WCAG 2.1 AA)

- Interactive digital header segments use real `<button>` elements with `aria-pressed` and accessible labels (`"Select hour"`, `"Select minute"`).
- Dial face exposes keyboard-operable `role="slider"` / `aria-valuemin` / `aria-valuemax` / `aria-valuenow` / `aria-valuetext` (e.g., `"09:30 AM"`).
- Keyboard controls:
  - `ArrowUp` / `ArrowRight` → increment by step (`Shift` for larger step).
  - `ArrowDown` / `ArrowLeft` → decrement by step.
  - `Tab` → move between hour segment, minute segment, AM/PM toggle, and dial.
  - `Enter` → switch hour → minute or trigger `onComplete`.
- Passes `vitest-axe` with zero violations.

---

## 9. Planned Showcases & MDX Path

Path: `apps/docs/content/react/components/(inputs)/time-clock-picker.mdx`

- `time-clock-picker-default` — 12-hour interactive analog + digital clock.
- `time-clock-picker-24h` — 24-hour dual-ring clock (`00–11` / `12–23`).
- `time-clock-picker-minute-step` — `1m`, `5m`, `15m`, `30m` snapping comparison.
- `time-clock-picker-constraints` — Business hours (`09:00`–`18:00`) with disabled dial stops.
- `time-clock-picker-sizes-variants` — `sm`, `md`, `lg` + `bordered`, `surface`, `shadow`, `flat`.
- `time-clock-picker-in-drawer` — Mobile-style alarm/meeting picker inside `@ideasui/drawer`.
- `time-clock-picker-rtl` — Mirrored header alignment under `dir="rtl"` (dial clockwise order remains universal).
