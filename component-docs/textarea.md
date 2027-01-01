# Textarea — TRD (Technical Reference Document)

## 1. Overview

**`Textarea`** (and compound **`InputField.Textarea`** / **`InputFieldTextarea`**) provides an accessible, multi-line text input exported from `@ideasui/input-field`. It supports auto-resizing (`useTextareaAutoResize`), min/max row bounds, directional resize handles, character counting, floating/inside label variants, and full form states (`isDisabled`, `isReadOnly`, `isRequired`, `isInvalid`).

- **Package:** `@ideasui/input-field` (`packages/components/input-field/`)
- **Re-exported by:** `@ideasui/react`
- **Category:** Forms & Inputs
- **Theme Recipe:** Shared with `packages/core/theme/src/recipes/input-field/` (`input-field.ts`, `input-field.css`)
- **MDX Docs:** `apps/docs/content/react/components/(inputs)/textarea.mdx`
- **Primary Exports:** `Textarea` (`Textarea.Label`, `Textarea.Input`, `Textarea.Description`, `Textarea.Error`), `InputFieldTextarea` (`InputField.Textarea`), `useTextareaAutoResize`, and types `InputFieldTextareaProps`, `TextareaClassNames`, `TextareaComponent`, `TextareaProps`, `TextareaResize`, `TextareaSlotProps`, `UseTextareaAutoResizeOptions`.

---

## 2. Directory Map

```text
packages/components/input-field/
├── src/
│   ├── textarea.tsx                  ← Standalone Textarea compound component
│   ├── input-field-textarea.tsx      ← Primitive InputField.Textarea subcomponent
│   ├── use-textarea-auto-resize.ts   ← Auto-resize hook (minRows / maxRows)
│   └── textarea.types.ts             ← Public TypeScript types & JSDoc
├── __tests__/
│   └── textarea.test.tsx             ← Vitest + RTL + vitest-axe
└── stories/
    └── textarea.stories.tsx
```

---

## 3. Props API (`TextareaProps`)

| Prop                                                     | Type                                                                                                    | Default           | Description                                                   |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ----------------- | ------------------------------------------------------------- |
| `label` / `description` / `errorMessage`                 | `ReactNode`                                                                                             | —                 | Visible label, helper text, and validation error message.     |
| `variant`                                                | `InputFieldVariant` (`'outline' \| 'filled' \| 'flushed' \| 'unstyled' \| 'shadow'`)                    | `'outline'`       | Visual surface variant.                                       |
| `labelVariant`                                           | `InputFieldLabelVariant` (`'default' \| 'inside-fixed' \| 'inside-floating' \| 'floating' \| 'inside'`) | `'default'`       | Label positioning and floating behavior.                      |
| `size`                                                   | `InputFieldSize` (`'sm' \| 'md' \| 'lg'`)                                                               | `'md'`            | Size scale.                                                   |
| `shadow`                                                 | `InputFieldShadow`                                                                                      | `false` _(JSDoc)_ | Shadow elevation level.                                       |
| `minRows`                                                | `number`                                                                                                | `3`               | Minimum visible rows.                                         |
| `maxRows`                                                | `number`                                                                                                | —                 | Maximum visible rows before vertical scrolling.               |
| `autoResize`                                             | `boolean`                                                                                               | `true`            | Auto-resizes height to fit content.                           |
| `resize`                                                 | `'none' \| 'vertical' \| 'horizontal' \| 'both'`                                                        | `'none'`          | Directional resize handle control.                            |
| `showCharacterCount`                                     | `boolean \| ((count: number, maxLength?: number) => ReactNode)`                                         | `false`           | Displays character counter (e.g. `24 / 200`).                 |
| `maxLength`                                              | `number`                                                                                                | —                 | Maximum characters allowed.                                   |
| `startContent` / `endContent`                            | `ReactNode`                                                                                             | —                 | Leading / trailing adornments inside the wrapper.             |
| `value` / `defaultValue`                                 | `string \| number \| readonly string[]`                                                                 | —                 | Controlled / uncontrolled value.                              |
| `placeholder` / `id` / `name` / `autoFocus`              | standard                                                                                                | —                 | Native textarea attributes.                                   |
| `isDisabled` / `isReadOnly` / `isRequired` / `isInvalid` | `boolean`                                                                                               | `false`           | Standard form field states.                                   |
| `onChange` / `onValueChange` / `onFocus` / `onBlur`      | callbacks                                                                                               | —                 | Event handlers (`onValueChange` receives string).             |
| `classNames`                                             | `TextareaClassNames`                                                                                    | —                 | Extends `InputFieldClassNames` with `textarea` and `counter`. |
| `slotProps`                                              | `TextareaSlotProps`                                                                                     | —                 | Extends `InputFieldSlotProps` with `textarea`.                |
| `className` / `style` / `children`                       | standard                                                                                                | —                 | Root styling and compound subcomponent children.              |

---

## 4. `InputFieldTextareaProps`

Extends `Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'>` with `startContent`, `endContent`, `minRows`, `maxRows`, `autoResize`, `resize`, `showCharacterCount`, `textareaRef`, `className`, `textareaClassName`, `autoFocus`, and `onValueChange`.

---

## 5. Showcases (`apps/docs/showcase/textarea/`)

10 demo files + `index.ts` exist under `apps/docs/showcase/textarea/`.
