# ButtonGroup — TRD (Technical Reference Document)

## 1. Overview

**`ButtonGroup`** (`Button.Group`) groups multiple `@ideasui/button` controls horizontally or vertically with shared visual props (`size`, `color`, `variant`, `radius`, `isDisabled`, `disableAnimation`, `fullWidth`) propagated via `ButtonGroupContext`.

- **Package:** `@ideasui/button` (`packages/components/button/src/button-group.tsx`)
- **Re-exported by:** `@ideasui/react`
- **Theme Recipe:** Shared with `packages/core/theme/src/recipes/button/` (`button.ts`, `button.css`)
- **MDX Docs:** `apps/docs/content/react/components/(buttons)/button-group.mdx`
- **Primary Exports:** `ButtonGroup`, `Button.Group`, `ButtonGroupContext`, `useButtonGroupContext`, `ButtonGroupProperties`, `ButtonGroupContextType`.

---

## 2. Props API (`ButtonGroupProperties`)

Extends `Omit<HTMLAttributes<HTMLDivElement>, 'color'>` and `ButtonGroupContextType`.

| Prop               | Type                                                                                                  | Default                  | Description                                |
| ------------------ | ----------------------------------------------------------------------------------------------------- | ------------------------ | ------------------------------------------ |
| `size`             | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                                                                | `'md'`                   | Shared size for child buttons.             |
| `color`            | `'primary' \| 'secondary' \| 'tertiary' \| 'success' \| 'warning' \| 'danger' \| 'info' \| 'neutral'` | `'primary'`              | Shared semantic color.                     |
| `variant`          | `'solid' \| 'outline' \| 'ghost' \| 'soft' \| 'link' \| 'text' \| 'elevated' \| 'surface'`            | `'solid'`                | Shared visual variant.                     |
| `radius`           | `'none' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'`                                                    | `'md'`                   | Shared corner radius.                      |
| `isDisabled`       | `boolean`                                                                                             | —                        | Disables all grouped buttons.              |
| `isAttached`       | `boolean`                                                                                             | `true`                   | Joins buttons seamlessly without gaps.     |
| `isVertical`       | `boolean`                                                                                             | `false`                  | Stacks buttons vertically.                 |
| `fullWidth`        | `boolean`                                                                                             | —                        | Stretches group across container width.    |
| `disableAnimation` | `boolean`                                                                                             | `false`                  | Suppresses transitions on grouped buttons. |
| `divider`          | `'full' \| 'middle' \| 'none'`                                                                        | `'full'` (when attached) | Divider style between attached buttons.    |
| `children`         | `ReactNode`                                                                                           | required                 | Child `Button` elements.                   |

---

## 3. DOM Attributes & BEM Classes

- Root element: `<div data-slot="button-group" data-attached={isAttached} data-vertical={isVertical} data-full-width={fullWidth}>`
- BEM classes: `.ideasui-btn-group`, `.ideasui-btn-group--attached`, `.ideasui-btn-group--horizontal` / `--vertical`, `.ideasui-btn-group--full-width`.
- Stories: `packages/components/button/stories/button-group.stories.tsx`.
