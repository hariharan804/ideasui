# Button — TRD (Technical Reference Document)

## 1. Overview

The **`@ideasui/button`** package provides the canonical accessible **`Button`** component (plus compound sub-components `Button.Label`, `Button.Icon`, `Button.Shortcut`, `Button.Spinner`, and `Button.Group`), built on React Aria `Button` primitives and Tailwind Variants.

- **Package:** `@ideasui/button` (`packages/components/button/`)
- **Re-exported by:** `@ideasui/react`
- **Dependencies:** `@ideasui/theme`, `@ideasui/utils`, `react-aria-components`
- **Category:** Buttons / Actions
- **Theme Recipe:** `packages/core/theme/src/recipes/button/` (`button.ts`, `button.css`)
- **MDX Docs:** `apps/docs/content/react/components/(buttons)/button.mdx`
- **Primary Exports:** `Button` (`Button.Label`, `Button.Icon`, `Button.Shortcut`, `Button.Spinner`, `Button.Group`), `ButtonGroup`, `ButtonGroupContext`, `useButtonGroupContext`, and types `ButtonClassNames`, `ButtonComponent`, `ButtonGroupContextType`, `ButtonGroupProperties`, `ButtonIconProperties`, `ButtonLabelProperties`, `ButtonProps`, `ButtonShortcutProperties`, `ButtonSlotProps`, `ButtonSpinnerProperties`.

---

## 2. Directory Map

```text
packages/components/button/
├── src/
│   ├── button.tsx                 ← Root Button + compound static attachments
│   ├── button-group.tsx           ← ButtonGroup container (see button-group.md)
│   ├── button-group-context.tsx   ← Shared context for grouped button props
│   ├── button.types.ts            ← Public TypeScript types & JSDoc
│   └── index.ts                   ← 'use client' barrel export
├── __tests__/
│   ├── button.test.tsx            ← Vitest + RTL + vitest-axe
│   └── button.spec.ts             ← Playwright visual regression tests
├── stories/
│   ├── button.stories.tsx         ← 12 stories
│   ├── button-group.stories.tsx   ← 7 stories
│   └── common.ts
├── CHANGELOG.md
├── package.json
├── README.md
├── tsconfig.json
└── tsup.config.ts
```

---

## 3. Recipe Variants & Defaults (`packages/core/theme/src/recipes/button/button.ts`)

| Variant            | Values                                                                                                | Default                  |
| ------------------ | ----------------------------------------------------------------------------------------------------- | ------------------------ |
| `variant`          | `'solid' \| 'outline' \| 'ghost' \| 'soft' \| 'link' \| 'text' \| 'elevated' \| 'surface'`            | `'solid'`                |
| `size`             | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                                                                | `'md'`                   |
| `color`            | `'primary' \| 'secondary' \| 'tertiary' \| 'success' \| 'warning' \| 'danger' \| 'info' \| 'neutral'` | `'primary'`              |
| `elevation`        | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl'`                                             | `'sm'`                   |
| `radius`           | `'none' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'`                                                    | `'md'`                   |
| `isDisabled`       | `boolean`                                                                                             | `false`                  |
| `isLoading`        | `boolean`                                                                                             | `false`                  |
| `disableAnimation` | `boolean`                                                                                             | `false`                  |
| `fullWidth`        | `boolean`                                                                                             | `false`                  |
| `isIconOnly`       | `boolean`                                                                                             | `false`                  |
| `isAttached`       | `boolean`                                                                                             | `false`                  |
| `isVertical`       | `boolean`                                                                                             | `false`                  |
| `divider`          | `'none' \| 'full' \| 'middle'`                                                                        | `'full'` (when attached) |

---

## 4. Props API (`ButtonProps`)

Extends React Aria `ButtonProps` (omitting `className`) and `ButtonVariantProps`.

- **Loading:** `isLoading` (`false`), `loadingIndicator`, `loadingPosition` (`'start' | 'end' | 'center'`, default `'start'`)
- **Adornments:** `startIcon`, `endIcon`, `shortcut`
- **Icon-only accessibility:** When `isIconOnly` is `true`, TypeScript enforces providing either `aria-label` or `aria-labelledby`.
- **Customization:** `className` (string or render fn), `children` (ReactNode or render fn), `classNames` (`base`, `label`, `startIcon`, `endIcon`, `spinner`, `shortcut`), `slotProps` (matching 6 slots).
- **Sub-component Props:**
  - `Button.Label` (`ButtonLabelProperties`)
  - `Button.Icon` (`ButtonIconProperties`: `placement?: 'start' | 'end'`)
  - `Button.Shortcut` (`ButtonShortcutProperties`)
  - `Button.Spinner` (`ButtonSpinnerProperties`: `label?: string`, default `'Loading'`)

---

## 5. Accessibility (WCAG 2.1 AA)

- Built on React Aria `Button` primitive (`onPress`, keyboard `Enter`/`Space`, `data-[pressed=true]`, `data-[focus-visible]`).
- Icon-only buttons enforce `aria-label` or `aria-labelledby` at the TypeScript level.
- Loading spinner exposes an accessible label (`'Loading'` by default).
- Passes `vitest-axe` with zero violations.
