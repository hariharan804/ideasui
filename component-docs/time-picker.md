# TimePicker — TRD (Technical Reference Document)

## 1. Overview

The **`@ideasui/time-picker`** component is an accessible, form-ready time picker featuring a trigger button and a floating scrollable column listbox popover powered by `@ideasui/date-core` and `@ideasui/overlay`. Supports 12h/24h formats, optional seconds, minute steps, min/max constraints, quick presets, clearable state, and a quick _Now_ action.

- **Package:** `@ideasui/time-picker` (`packages/components/time-picker/`)
- **Re-exported by:** `@ideasui/react`
- **Dependencies:** `@ideasui/date-core`, `@ideasui/overlay`, `@ideasui/theme`, `@ideasui/utils`
- **Category:** Forms & Inputs
- **Theme Recipe:** `packages/core/theme/src/recipes/time-picker/` (`time-picker.ts`, `time-picker.css`)
- **MDX Docs:** `apps/docs/content/react/components/(inputs)/time-picker.mdx`
- **Primary Exports:** `TimePicker`, `formatTimeDisplay`, `formatTimeISO`, `getDefaultTimePresets`, `parseTimeInput` (plus types `TimeInput`, `TimePickerClassNames`, `TimePickerIconPosition`, `TimePickerMode`, `TimePickerProps`, `TimePickerSize`, `TimePickerSlotProps`, `TimePickerVariant`, `TimePreset`, `TimeValue`).

---

## 2. Directory Map

```text
packages/components/time-picker/
├── src/
│   ├── time-picker.tsx          ← Root TimePicker (forwardRef, popover wrapper)
│   ├── time-picker-slots.tsx    ← Label, trigger wrapper, clear button, description/error
│   ├── time-picker-panel.tsx    ← Multi-column popover body, presets, footer
│   ├── time-picker-column.tsx   ← Scrollable hour/minute/second/period column
│   ├── time-picker-icons.tsx    ← Clock & clear SVG icons
│   ├── time-picker-utils.ts     ← Re-exports from @ideasui/date-core
│   ├── time-picker.types.ts     ← Public TypeScript types & JSDoc
│   └── index.ts                 ← 'use client' barrel export
├── __tests__/
│   └── time-picker.test.tsx     ← Vitest + RTL + vitest-axe
├── stories/
│   └── time-picker.stories.tsx
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

---

## 3. Props API

| Prop                                                     | Type                                             | Default          | Description                                                                                                                                                                  |
| -------------------------------------------------------- | ------------------------------------------------ | ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                     | `string`                                         | auto-generated   | Explicit field ID.                                                                                                                                                           |
| `name`                                                   | `string`                                         | —                | Hidden `<input>` name emitting `HH:mm` or `HH:mm:ss`.                                                                                                                        |
| `label` / `description` / `errorMessage`                 | `ReactNode`                                      | —                | Standard form field text slots.                                                                                                                                              |
| `placeholder`                                            | `string`                                         | `'Select time'`  | Placeholder text when empty.                                                                                                                                                 |
| `value` / `defaultValue`                                 | `TimeInput \| null`                              | `null`           | Controlled / uncontrolled time value (`TimeValue` or `'HH:mm'` / `'HH:mm:ss'`).                                                                                              |
| `onChange`                                               | `(value: TimeValue \| null) => void`             | —                | Fired on time change or clear.                                                                                                                                               |
| `isOpen` / `defaultOpen`                                 | `boolean`                                        | `false`          | Controlled / uncontrolled popover state.                                                                                                                                     |
| `onOpenChange`                                           | `(isOpen: boolean) => void`                      | —                | Fired on open state changes.                                                                                                                                                 |
| `pickerMode`                                             | `'time' \| 'hour'`                               | `'time'`         | Full time columns or hour-only mode.                                                                                                                                         |
| `hourCycle`                                              | `12 \| 24`                                       | `12`             | 12-hour (AM/PM) or 24-hour format.                                                                                                                                           |
| `minuteStep`                                             | `number`                                         | `5`              | Step increment for minute column.                                                                                                                                            |
| `showSeconds`                                            | `boolean`                                        | `false`          | Displays seconds column.                                                                                                                                                     |
| `minTime` / `maxTime`                                    | `TimeInput`                                      | —                | Inclusive selectable bounds.                                                                                                                                                 |
| `presets`                                                | `readonly TimePreset[]`                          | —                | Custom quick presets inside the popover.                                                                                                                                     |
| `showPresets`                                            | `boolean`                                        | `false`          | Shows built-in presets (`09:00 AM`, `12:00 PM`, `02:30 PM`, `05:30 PM`).                                                                                                     |
| `showNowButton`                                          | `boolean`                                        | `true`           | Displays quick _Now_ button in footer.                                                                                                                                       |
| `isClearable`                                            | `boolean`                                        | `true`           | Displays clear button when a time is selected.                                                                                                                               |
| `variant`                                                | `'outline' \| 'filled' \| 'flushed' \| 'shadow'` | `'outline'`      | Trigger surface variant.                                                                                                                                                     |
| `size`                                                   | `'sm' \| 'md' \| 'lg'`                           | `'md'`           | Trigger and column density preset.                                                                                                                                           |
| `fullWidth`                                              | `boolean`                                        | `true`           | Stretches field to container width.                                                                                                                                          |
| `icon` / `clearIcon`                                     | `ReactNode`                                      | defaults         | Custom trigger and clear icons.                                                                                                                                              |
| `iconPosition`                                           | `'start' \| 'end'`                               | `'end'`          | Logical start/end icon placement.                                                                                                                                            |
| `placement`                                              | `OverlayPlacement`                               | `'bottom start'` | Popover placement relative to trigger.                                                                                                                                       |
| `isDismissable`                                          | `boolean`                                        | `true`           | Closes popover on outside click.                                                                                                                                             |
| `isKeyboardDismissDisabled`                              | `boolean`                                        | `false`          | Disables Escape dismissal.                                                                                                                                                   |
| `isRequired` / `isDisabled` / `isReadOnly` / `isInvalid` | `boolean`                                        | `false`          | Form field states.                                                                                                                                                           |
| `aria-label`                                             | `string`                                         | —                | Accessible label fallback when `label` is omitted.                                                                                                                           |
| `classNames`                                             | `TimePickerClassNames`                           | —                | Overrides for `base`, `label`, `triggerWrapper`, `trigger`, `value`, `icon`, `clearButton`, `popover`, `panel`, `presets`, `presetButton`, `footer`, `description`, `error`. |
| `slotProps`                                              | `TimePickerSlotProps`                            | —                | Attributes for `label`, `triggerWrapper`, `trigger`, `icon`, `clearButton`, `popover`, `presets`, `footer`, `description`, `error`.                                          |
| `className`                                              | `string`                                         | —                | Custom root class name.                                                                                                                                                      |

---

## 4. Slot Map (`data-slot`)

`time-picker`, `time-picker-label`, `time-picker-trigger-wrapper`, `time-picker-trigger`, `time-picker-icon`, `time-picker-clear`, `time-picker-presets`, `time-picker-footer`, `time-picker-description`, `time-picker-error`.

> Recipe `time-picker.ts` also defines `value`, `popover`, `panel`, `columns`, `column`, `columnHeader`, `option`, `presetButton`, and `nowButton`.

---

## 5. Showcases (`apps/docs/showcase/time-picker/`)

`default.tsx`, `constraints.tsx`, `hour-only.tsx`, `icons.tsx`, `meeting-scheduler.tsx`, `presets.tsx`, `rtl.tsx`, `seconds.tsx`, `slot-booking.tsx`, `twenty-four-hour.tsx`, `variants.tsx`.
