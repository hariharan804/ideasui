# TimeClockPicker — TRD (Technical Reference Document)

## 1. Overview

The **`@ideasui/time-clock-picker`** component is a form-field trigger (and optional editable input) that opens a floating `@ideasui/time-clock` analog radial dial inside an `@ideasui/overlay` `OverlayPositioner` popover. It supports controlled/uncontrolled values, form integration via hidden input, clearable state, deferred Apply/Cancel commit mode, and full WCAG 2.1 AA accessibility.

- **Package:** `@ideasui/time-clock-picker` (`packages/components/time-clock-picker/`)
- **Re-exported by:** `@ideasui/react`
- **Dependencies:** `@ideasui/date-core`, `@ideasui/overlay`, `@ideasui/theme`, `@ideasui/time-clock`, `@ideasui/utils`
- **Category:** Forms & Inputs
- **Theme Recipe:** `packages/core/theme/src/recipes/time-clock-picker/` (`time-clock-picker.ts`, `time-clock-picker.css`)
- **MDX Docs:** `apps/docs/content/react/components/(inputs)/time-clock-picker.mdx`
- **Primary Exports:** `TimeClockPicker`, plus re-exports from `@ideasui/time-clock` (`formatClockISO`, `formatClockTime`, `parseClockTime`, `TimeClockInput`, `TimeClockValue`) and types `TimeClockPickerClassNames`, `TimeClockPickerIconPosition`, `TimeClockPickerPlacement`, `TimeClockPickerProps`, `TimeClockPickerSize`, `TimeClockPickerSlotProps`, `TimeClockPickerVariant`.

---

## 2. Architecture & Dependency Direction (Strict DAG)

```mermaid
flowchart TD
    DC["@ideasui/date-core"]
    OV["@ideasui/overlay\n(OverlayPositioner)"]
    TC["@ideasui/time-clock\n(Analog Dial)"]
    TCP["@ideasui/time-clock-picker\n(Form Trigger + Popover Wrapper)"]

    DC --> TC
    TC --> TCP
    OV --> TCP
```

---

## 3. Directory Map

```text
packages/components/time-clock-picker/
├── src/
│   ├── time-clock-picker.tsx        ← Root TimeClockPicker (forwardRef, popover & deferred commit)
│   ├── time-clock-picker-slots.tsx  ← Label, trigger/input wrapper, clear button, description/error
│   ├── time-clock-picker-icons.tsx  ← Clock & clear SVG icons
│   ├── time-clock-picker.types.ts   ← Public TypeScript types & JSDoc
│   └── index.ts                     ← 'use client' barrel export
├── __tests__/
│   └── time-clock-picker.test.tsx   ← Vitest + RTL + vitest-axe
├── stories/
│   └── time-clock-picker.stories.tsx
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

---

## 4. Props API

| Prop                                                     | Type                                                                              | Default             | Description                                                                                                                                                                          |
| -------------------------------------------------------- | --------------------------------------------------------------------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `id`                                                     | `string`                                                                          | auto-generated      | Custom trigger element id.                                                                                                                                                           |
| `name`                                                   | `string`                                                                          | —                   | Emits `<input type="hidden" name={name}>` with `HH:mm` ISO value for native form submissions.                                                                                        |
| `label`                                                  | `ReactNode`                                                                       | —                   | Visible form field label.                                                                                                                                                            |
| `description`                                            | `ReactNode`                                                                       | —                   | Helper text shown below the trigger when valid.                                                                                                                                      |
| `errorMessage`                                           | `ReactNode`                                                                       | —                   | Validation message displayed when `isInvalid` is true.                                                                                                                               |
| `placeholder`                                            | `string`                                                                          | `'Select time'`     | Placeholder text when no time is selected.                                                                                                                                           |
| `value` / `defaultValue`                                 | `TimeClockInput \| null`                                                          | `null`              | Controlled / uncontrolled selected time.                                                                                                                                             |
| `onChange`                                               | `(value: TimeClockValue \| null) => void`                                         | —                   | Fired when the time changes or clears to `null`.                                                                                                                                     |
| `isOpen` / `defaultOpen`                                 | `boolean`                                                                         | `false`             | Controlled / uncontrolled popover open state.                                                                                                                                        |
| `onOpenChange`                                           | `(open: boolean) => void`                                                         | —                   | Fired when the popover opens or closes.                                                                                                                                              |
| `hourCycle`                                              | `12 \| 24`                                                                        | `12`                | Passed to `@ideasui/time-clock` (12h single ring or 24h dual ring).                                                                                                                  |
| `minuteStep`                                             | `number`                                                                          | `5`                 | Minute snap step (`1`, `5`, `10`, `15`, `30`).                                                                                                                                       |
| `minTime` / `maxTime`                                    | `TimeClockInput`                                                                  | —                   | Inclusive minimum / maximum selectable time.                                                                                                                                         |
| `autoAdvance`                                            | `boolean`                                                                         | `true`              | Advances from hour dial to minute dial after selecting an hour.                                                                                                                      |
| `showNowButton`                                          | `boolean`                                                                         | `false`             | Shows a quick _Now_ button inside the clock footer.                                                                                                                                  |
| `showApplyButton`                                        | `boolean`                                                                         | `false`             | Deferred commit mode with Cancel / OK footer buttons inside the popover.                                                                                                             |
| `applyLabel` / `cancelLabel`                             | `ReactNode`                                                                       | `'OK'` / `'Cancel'` | Custom labels for footer action buttons when `showApplyButton` is enabled.                                                                                                           |
| `shouldCloseOnSelect`                                    | `boolean`                                                                         | `true`              | Closes popover when minute selection finishes (ignored when `showApplyButton` is true).                                                                                              |
| `variant`                                                | `'outline' \| 'filled' \| 'shadow' \| 'flushed'`                                  | `'outline'`         | Visual trigger surface variant.                                                                                                                                                      |
| `size`                                                   | `'sm' \| 'md' \| 'lg'`                                                            | `'md'`              | Trigger and popover clock size preset.                                                                                                                                               |
| `fullWidth`                                              | `boolean`                                                                         | `true`              | Stretches trigger to full parent width.                                                                                                                                              |
| `icon`                                                   | `ReactNode`                                                                       | clock icon          | Custom icon rendered inside the trigger.                                                                                                                                             |
| `iconPosition`                                           | `'start' \| 'end'`                                                                | `'end'`             | Logical start or end edge for the trigger icon.                                                                                                                                      |
| `clearIcon`                                              | `ReactNode`                                                                       | clear icon          | Custom icon inside the clear button.                                                                                                                                                 |
| `isClearable`                                            | `boolean`                                                                         | `true`              | Shows the clear button when a time is selected.                                                                                                                                      |
| `placement`                                              | `'bottom' \| 'bottom start' \| 'bottom end' \| 'top' \| 'top start' \| 'top end'` | `'bottom start'`    | Popover placement relative to the trigger.                                                                                                                                           |
| `isDismissable`                                          | `boolean`                                                                         | `true`              | Allows closing popover on outside click.                                                                                                                                             |
| `isKeyboardDismissDisabled`                              | `boolean`                                                                         | `false`             | Disables closing popover with `Escape`.                                                                                                                                              |
| `allowInput`                                             | `boolean`                                                                         | `false`             | Enables typing or pasting time strings directly (`09:30`, `9:30 PM`, `14:45`).                                                                                                       |
| `isRequired` / `isDisabled` / `isReadOnly` / `isInvalid` | `boolean`                                                                         | `false`             | Standard form field states.                                                                                                                                                          |
| `aria-label`                                             | `string`                                                                          | —                   | Accessible label when no visible `label` is provided.                                                                                                                                |
| `classNames`                                             | `TimeClockPickerClassNames`                                                       | —                   | Overrides for `base`, `label`, `triggerWrapper`, `trigger`, `value`, `icon`, `clearButton`, `description`, `error`, `popover`, `clockWrap`, `footer`, `applyButton`, `cancelButton`. |
| `slotProps`                                              | `TimeClockPickerSlotProps`                                                        | —                   | HTML attributes for `label`, `triggerWrapper`, `trigger`, `icon`, `clearButton`, `description`, `error`, `popover`, `footer`, `applyButton`, `cancelButton`.                         |
| `className`                                              | `string`                                                                          | —                   | Custom root class name.                                                                                                                                                              |

---

## 5. Slot Map & BEM Contract

| Slot            | `data-slot`                         | BEM Class                                     |
| --------------- | ----------------------------------- | --------------------------------------------- |
| Root            | `time-clock-picker`                 | `.ideasui-time-clock-picker`                  |
| Label           | `time-clock-picker-label`           | `.ideasui-time-clock-picker__label`           |
| Trigger Wrapper | `time-clock-picker-trigger-wrapper` | `.ideasui-time-clock-picker__trigger-wrapper` |
| Trigger Button  | `time-clock-picker-trigger`         | `.ideasui-time-clock-picker__trigger`         |
| Input _(edit)_  | `time-clock-picker-input`           | _(when `allowInput={true}`)_                  |
| Value           | `time-clock-picker-value`           | `.ideasui-time-clock-picker__value`           |
| Icon            | `time-clock-picker-icon`            | `.ideasui-time-clock-picker__icon`            |
| Clear Button    | `time-clock-picker-clear`           | `.ideasui-time-clock-picker__clear`           |
| Footer          | `time-clock-picker-footer`          | `.ideasui-time-clock-picker__footer`          |
| Description     | `time-clock-picker-description`     | `.ideasui-time-clock-picker__description`     |
| Error           | `time-clock-picker-error`           | `.ideasui-time-clock-picker__error`           |

> Recipe `time-clock-picker.ts` also defines `popover`, `clockWrap`, `footerActions`, `cancelButton`, and `applyButton`.

---

## 6. Showcases (`apps/docs/showcase/time-clock-picker/`)

- `default.tsx` — Basic trigger + floating analog clock popover.
- `apply-cancel.tsx` — Deferred commit mode with Cancel / OK footer.
- `constraints.tsx` — Min/max business hours.
- `icons.tsx` — Custom trigger icon & `iconPosition`.
- `sizes-variants.tsx` — `sm`, `md`, `lg` + `outline`, `filled`, `shadow`, `flushed`.
- `twenty-four-hour.tsx` — 24-hour dual concentric dial.
- `rtl.tsx` — Right-to-left form field layout.
