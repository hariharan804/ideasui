# Select Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `Select` + `SelectLabel` + `SelectTrigger` + `SelectValue` + `SelectPopover` + `SelectListBox` + `SelectOption` + `SelectSection` + `SelectDescription` + `SelectError` (Compound + Single Component Shorthand)
- **Package:** `@ideasui/select`
- **Directory:** `packages/components/select/`
- **Primary Exports:** `Select`, `SelectLabel`, `SelectTrigger`, `SelectValue`, `SelectPopover`, `SelectListBox`, `SelectOption`, `SelectSection`, `SelectDescription`, `SelectError` (plus dot-notation `Select.Label`, `Select.Trigger`, `Select.Value`, `Select.Popover`, `Select.ListBox`, `Select.Option`, `Select.Section`, `Select.Description`, `Select.Error`)
- **Category:** Forms & Inputs
- **Recipe Location:** `packages/core/theme/src/recipes/select/select.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/select/select.css`

### Purpose

`Select` lets users choose a **single** or **multiple** options from a collapsible, keyboard-navigable dropdown listbox. It mirrors **`InputField`'s exact prop surface and label behavior** (`variant`, `labelVariant`, `size`, `shadow`, `isRequired`, `isDisabled`, `isReadOnly`, `isInvalid`, `label`, `placeholder`, `description`, `errorMessage`, `startContent`, `endContent`, `classNames`, `slotProps`), adds collision-aware auto-flip positioning (opens **above** automatically when bottom space is unavailable), controlled/default open state (`isOpen`, `defaultOpen`, `onOpenChange`), and `labelScope` / `valueScope` field accessors for arbitrary API data.

Key Features:

- **100% consistent with `InputField`** — same `variant` (`outline` | `filled` | `flushed` | `unstyled` | `shadow`), `labelVariant` (`default` | `inside-fixed` | `inside-floating` | `floating` | `inside`), `size` (`sm` | `md` | `lg`), `shadow`, `classNames`, and `slotProps`
- **Single & Multiple selection** — `selectionMode="single"` (default) or `selectionMode="multiple"` (renders selected values as dismissible `@ideasui/chip` pills or summarized count)
- **Open state control** — `defaultOpen`, `isOpen`, and `onOpenChange`
- **Auto-flip placement** — `shouldFlip={true}` (default) via React Aria `Popover` automatically opens the listbox **above** the trigger when bottom viewport space is insufficient (`placement="bottom-start"` default)
- **Flexible data mapping** — `labelScope` and `valueScope` accept either a property key (`string`) or getter function `(item) => ...` for raw API arrays
- **Compound + Single Component (Shorthand) APIs** — pass `items` + `label` + `description` + `errorMessage` directly to `<Select />` **or** compose `<Select.Trigger>`, `<Select.Popover>`, `<Select.ListBox>`, `<Select.Option>` manually
- **Form states** — `isRequired`, `isDisabled`, `isReadOnly`, `isInvalid`, `name`
- **Adornments & sections** — `startContent` / `endContent` on trigger and options, `Select.Section` with non-interactive heading
- **Disabled options** — `disabledKeys` skipped automatically during arrow-key & typeahead navigation
- **Real IdeasUI OKLCH tokens** — `bg-surface`, `bg-surface-overlay`, `bg-surface-muted`, `border-border-base`, `border-border-danger`, `data-[focus-visible]:outline-border-focus`
- **`'use client'` SSR-safe entrypoint**
- **`data-slot` attributes** on every rendered DOM slot
- **Zero-violation `vitest-axe` accessibility testing**

---

## 2. Package Architecture & Directory Map

```
packages/components/select/
├── src/
│   ├── select.tsx               ← Root Select + shorthand rendering + dot-notation attachments
│   ├── select-label.tsx         ← Label slot (supports all InputField labelVariants)
│   ├── select-trigger.tsx       ← Trigger button + adornments + chevron indicator
│   ├── select-value.tsx         ← Selected value / Chip tags / placeholder renderer
│   ├── select-popover.tsx       ← Auto-flipping floating Popover wrapper
│   ├── select-listbox.tsx       ← ListBox container (single or multiple)
│   ├── select-option.tsx        ← Individual ListBoxItem with checkmark + adornments
│   ├── select-section.tsx       ← Grouped option section with header
│   ├── select-description.tsx   ← Helper description text
│   ├── select-error.tsx         ← Validation error alert text
│   ├── select-context.ts        ← SelectContext + required hook
│   ├── select.types.ts          ← Full TypeScript interfaces with JSDoc
│   ├── resolve-scope.ts         ← Helper for labelScope / valueScope resolution
│   └── index.ts                 ← 'use client' barrel export
├── __tests__/
│   └── select.test.tsx          ← Vitest + RTL + vitest-axe
├── stories/
│   └── select.stories.tsx       ← Storybook stories (@storybook/react-vite)
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/select/
├── select.ts                    ← Tailwind Variants tv() slot recipe
├── select.css                   ← @layer components standalone BEM CSS
└── index.ts                     ← Recipe barrel export
```

### Dependency Flow

```
@ideasui/select → @ideasui/chip, @ideasui/theme, @ideasui/utils, react-aria-components
@ideasui/react  → @ideasui/select (re-export in master barrel)
```

---

## 3. Component Architecture

Built on **React Aria** `Select`, `Popover`, `ListBox`, `ListBoxItem`, `ListBoxSection`, `Header`, `Label`, `Button`, and `Text` primitives.

### Slot Map

| Sub-Component       | `data-slot`          | Default Element | Notes                                           |
| ------------------- | -------------------- | --------------- | ----------------------------------------------- |
| `Select`            | `select`             | `<div>`         | Root form field container                       |
| `SelectLabel`       | `select-label`       | `<label>`       | Matches `InputField` `labelVariant` positions   |
| `SelectTrigger`     | `select-trigger`     | `<button>`      | Opens popover; hosts adornments, value, chevron |
| `SelectValue`       | `select-value`       | `<span>`        | Single label, placeholder, or `Chip` list       |
| `SelectPopover`     | `select-popover`     | `<div>`         | Auto-flipping overlay (`shouldFlip` = `true`)   |
| `SelectListBox`     | `select-listbox`     | `<div>`         | Scrollable `role="listbox"` container           |
| `SelectOption`      | `select-option`      | `<div>`         | `role="option"` with selected checkmark         |
| `SelectSection`     | `select-section`     | `<div>`         | Optional labeled option group                   |
| `SelectDescription` | `select-description` | `<p>`           | Linked via `aria-describedby`                   |
| `SelectError`       | `select-error`       | `<p>`           | Shown when `isInvalid` is `true`                |

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { Select } from '@ideasui/react';
import { Globe } from 'lucide-react';

// 1. Single Component (Shorthand) — mirrors InputField props
<Select
  label="Framework"
  labelVariant="floating"
  variant="outline"
  placeholder="Select a framework"
  description="Choose your primary frontend framework."
  startContent={<Globe className="size-4" />}
  defaultSelectedKey="react"
  defaultOpen={false}
  shouldFlip
  items={[
    { id: 'react', label: 'React' },
    { id: 'vue', label: 'Vue' },
    { id: 'svelte', label: 'Svelte', isDisabled: true },
  ]}
/>

// 2. Multiple Selection with Chip tags
<Select
  label="Skills"
  selectionMode="multiple"
  defaultSelectedKeys={['react', 'ts']}
  items={[
    { id: 'react', label: 'React' },
    { id: 'ts', label: 'TypeScript' },
    { id: 'tailwind', label: 'Tailwind CSS' },
  ]}
/>

// 3. Raw API objects using labelScope & valueScope
const users = [
  { userId: 'u_1', fullName: 'Ada Lovelace', role: 'Engineer' },
  { userId: 'u_2', fullName: 'Grace Hopper', role: 'Architect' },
];

<Select
  label="Assignee"
  items={users}
  labelScope="fullName"
  valueScope="userId"
  onSelectionChange={(id) => console.log('Selected userId:', id)}
/>

// Also accepts functions
<Select
  label="Assignee"
  items={users}
  labelScope={(u) => `${u.fullName} (${u.role})`}
  valueScope={(u) => u.userId}
/>

// 4. Compound API (Full Control)
<Select defaultSelectedKey="pro" variant="filled">
  <Select.Label>Plan</Select.Label>
  <Select.Trigger>
    <Select.Value placeholder="Choose a plan" />
  </Select.Trigger>
  <Select.Popover placement="bottom-start" shouldFlip>
    <Select.ListBox>
      <Select.Option id="free">Free</Select.Option>
      <Select.Option id="pro">Pro</Select.Option>
      <Select.Option id="enterprise">Enterprise</Select.Option>
    </Select.ListBox>
  </Select.Popover>
  <Select.Description>You can change plans anytime.</Select.Description>
</Select>
```

### TypeScript Definition (`select.types.ts`)

```tsx
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { Key, PopoverProps } from 'react-aria-components';

/** Mirrors InputFieldVariant for full form-control consistency. */
export type SelectVariant = 'outline' | 'filled' | 'flushed' | 'unstyled' | 'shadow';

/** Mirrors InputFieldLabelVariant for full form-control consistency. */
export type SelectLabelVariant =
  'default' | 'inside-fixed' | 'inside-floating' | 'floating' | 'inside';

/** Mirrors InputFieldSize. */
export type SelectSize = 'sm' | 'md' | 'lg';

/** Mirrors InputFieldShadow. */
export type SelectShadow = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/** Single or multiple option selection mode. */
export type SelectSelectionMode = 'single' | 'multiple';

/** Popover placement options (auto-flips to top when bottom space is unavailable). */
export type SelectPlacement =
  'bottom' | 'bottom-start' | 'bottom-end' | 'top' | 'top-start' | 'top-end';

/** Field key or getter function used by `labelScope` / `valueScope`. */
export type SelectScope<T extends object = Record<string, unknown>, R = string> =
  (keyof T & string) | ((item: T) => R);

export interface SelectOptionConfig {
  readonly id?: Key;
  readonly label?: ReactNode;
  readonly textValue?: string;
  readonly description?: string;
  readonly startContent?: ReactNode;
  readonly endContent?: ReactNode;
  readonly isDisabled?: boolean;
  readonly [key: string]: unknown;
}

export interface SelectClassNames {
  readonly root?: string;
  readonly label?: string;
  readonly trigger?: string;
  readonly value?: string;
  readonly startContent?: string;
  readonly endContent?: string;
  readonly indicator?: string;
  readonly popover?: string;
  readonly listbox?: string;
  readonly option?: string;
  readonly section?: string;
  readonly description?: string;
  readonly errorMessage?: string;
}

export interface SelectSlotProps {
  readonly root?: HTMLAttributes<HTMLDivElement>;
  readonly label?: Record<string, unknown>;
  readonly trigger?: Record<string, unknown>;
  readonly popover?: Partial<PopoverProps>;
  readonly description?: Record<string, unknown>;
  readonly errorMessage?: Record<string, unknown>;
  /** Alias matching InputFieldSlotProps. */
  readonly error?: Record<string, unknown>;
}

export interface SelectProps<T extends object = SelectOptionConfig> {
  /** Explicit control ID. Overrides auto-generated ID. */
  readonly id?: string;
  /** Form control name for HTML form submission. */
  readonly name?: string;
  /** Visual style variant matching InputField. @default 'outline' */
  readonly variant?: SelectVariant;
  /** Label positioning/behavior matching InputField. @default 'default' */
  readonly labelVariant?: SelectLabelVariant;
  /** Size scale matching InputField. @default 'md' */
  readonly size?: SelectSize;
  /** Shadow elevation matching InputField. @default 'none' */
  readonly shadow?: SelectShadow | boolean;
  /** Single or multiple selection mode. @default 'single' */
  readonly selectionMode?: SelectSelectionMode;
  /** Shorthand field label. */
  readonly label?: ReactNode;
  /** Shorthand placeholder text. @default 'Select an option' */
  readonly placeholder?: string;
  /** Shorthand helper description shown below trigger. */
  readonly description?: ReactNode;
  /** Shorthand error message shown when `isInvalid` is `true`. */
  readonly errorMessage?: ReactNode;
  /** Option data array for shorthand rendering. */
  readonly items?: readonly T[];
  /** Property key or getter resolving each item's display label. @default 'label' */
  readonly labelScope?: SelectScope<T, ReactNode>;
  /** Property key or getter resolving each item's unique value/key. @default 'id' */
  readonly valueScope?: SelectScope<T, Key>;
  /** Controlled selected key (when `selectionMode="single"`). */
  readonly selectedKey?: Key | null;
  /** Initial selected key (uncontrolled single mode). */
  readonly defaultSelectedKey?: Key;
  /** Fired when selection changes in single mode. */
  readonly onSelectionChange?: (key: Key | null) => void;
  /** Controlled selected keys (when `selectionMode="multiple"`). */
  readonly selectedKeys?: Iterable<Key>;
  /** Initial selected keys (uncontrolled multiple mode). */
  readonly defaultSelectedKeys?: Iterable<Key>;
  /** Fired when selection changes in multiple mode. */
  readonly onSelectedKeysChange?: (keys: Set<Key>) => void;
  /** Maximum visible Chips in multiple mode before showing `+N`. */
  readonly maxVisibleChips?: number;
  /** Disabled option keys skipped by keyboard navigation. */
  readonly disabledKeys?: Iterable<Key>;
  /** Controlled popover open state. */
  readonly isOpen?: boolean;
  /** Default popover open state on mount. @default false */
  readonly defaultOpen?: boolean;
  /** Callback fired when the popover opens or closes. */
  readonly onOpenChange?: (isOpen: boolean) => void;
  /** Preferred popover placement. @default 'bottom-start' */
  readonly placement?: SelectPlacement;
  /** Automatically flips to top when bottom viewport space is unavailable. @default true */
  readonly shouldFlip?: boolean;
  /** Leading adornment rendered inside the trigger (matches InputField). */
  readonly startContent?: ReactNode;
  /** Trailing adornment rendered before the chevron indicator (matches InputField). */
  readonly endContent?: ReactNode;
  /** Marks the select as disabled. @default false */
  readonly isDisabled?: boolean;
  /** Marks the select as read-only. @default false */
  readonly isReadOnly?: boolean;
  /** Marks the select as required. @default false */
  readonly isRequired?: boolean;
  /** Marks the select as invalid. @default false */
  readonly isInvalid?: boolean;
  /** Slot class overrides (matches InputFieldClassNames keys). */
  readonly classNames?: SelectClassNames;
  /** Slot prop overrides (matches InputFieldSlotProps keys). */
  readonly slotProps?: SelectSlotProps;
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly children?: ReactNode;
}
```

---

## 5. Auto-Flip Popover Behavior (Bottom → Top)

`SelectPopover` passes the following defaults to React Aria `Popover` (powered by `@react-aria/overlays` `useOverlayPosition`):

- `placement={placement}` (default `'bottom-start'`)
- `shouldFlip={shouldFlip}` (default `true`)
- `offset={6}` (6px gap between trigger and listbox)
- `containerPadding={12}` (12px viewport safety margin)
- `maxHeight={320}` (scrolls cleanly inside `SelectListBox` when options exceed space)
- Sets `data-placement="top"` or `"bottom"` on the rendered popover so entrance animations slide cleanly from the trigger edge (`translate-y-1` when opened below, `-translate-y-1` when flipped above).

---

## 6. Design Tokens & Recipe (`packages/core/theme/src/recipes/select/select.ts`)

- **Shared `InputField` surface parity:** `outline`, `filled`, `flushed`, `unstyled`, `shadow` variants and `default`, `inside-fixed`, `inside-floating`, `floating`, `inside` label variants reuse the exact same OKLCH tokens as `packages/core/theme/src/recipes/input-field/`.
- **Focus & hover:** `data-[focus-visible]:outline-border-focus data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2` (no pointer-press focus ring flash).
- **Invalid & disabled:** `data-[invalid]:border-border-danger`, `data-[disabled]:pointer-events-none data-[disabled]:opacity-50`.
- **Chevron rotation:** Tailwind v4 `rotate-180` when `data-[open]` is present; use individual CSS `rotate: 180deg` (never mix `transform: rotate(...)` with `rotate-180`).
- **Popover:** `bg-surface-overlay border-border-base rounded-xl border p-1 shadow-lg outline-none`.
- **Option:** `hover:bg-surface-muted data-[focused]:bg-surface-muted data-[selected]:text-primary data-[selected]:font-medium rounded-lg px-3 py-2 text-sm outline-none`.
- **Reduced motion & tap highlight:** `[-webkit-tap-highlight-color:transparent]` and `prefers-reduced-motion: reduce`.

---

## 7. Accessibility Requirements (WCAG 2.1 AA)

- Built on `react-aria-components` `Select`, `Popover`, `ListBox`, and `ListBoxItem`
- Trigger button linked via `aria-labelledby` (label + value) and `aria-describedby` (description / error)
- Full keyboard support: `ArrowDown` / `ArrowUp` / `Enter` / `Space` to open, arrow keys + `Home` / `End` + typeahead to navigate, `Escape` to close
- Multiple mode sets `aria-multiselectable="true"` on the listbox and allows toggling options without closing the menu
- Disabled options carry `aria-disabled="true"` and are skipped automatically
- Invalid state exposes `aria-invalid="true"` and renders error message with `role="alert"`
- Must pass `vitest-axe` with **zero violations** (closed, open, single, multiple, invalid, disabled)

---

## 8. Docs Showcases (`apps/docs/showcase/select/`)

| Demo Key                | File                        | Description                                              |
| ----------------------- | --------------------------- | -------------------------------------------------------- |
| `select-default`        | `select/default.tsx`        | Basic compound single select                             |
| `select-shorthand`      | `select/shorthand.tsx`      | Single Component (Shorthand) matching `InputField`       |
| `select-multiple`       | `select/multiple.tsx`       | `selectionMode="multiple"` with dismissible `Chip` tags  |
| `select-scopes`         | `select/scopes.tsx`         | Raw API objects using `labelScope` & `valueScope`        |
| `select-variants`       | `select/variants.tsx`       | `outline`, `filled`, `flushed`, `unstyled`, `shadow`     |
| `select-label-variants` | `select/label-variants.tsx` | `default`, `inside-fixed`, `inside-floating`, `floating` |
| `select-sizes`          | `select/sizes.tsx`          | `sm`, `md`, `lg`                                         |
| `select-placement`      | `select/placement.tsx`      | `defaultOpen`, `placement`, and auto-flip (bottom → top) |
| `select-states`         | `select/states.tsx`         | `isRequired`, `isInvalid`, `isDisabled`, `isReadOnly`    |
| `select-icons`          | `select/icons.tsx`          | `startContent` / `endContent` + option descriptions      |
| `select-sections`       | `select/sections.tsx`       | Grouped options via `Select.Section`                     |
| `select-controlled`     | `select/controlled.tsx`     | Controlled `selectedKey` / `selectedKeys` & `isOpen`     |

---

## 9. Definition of Done Checklist

Follow [COMPONENT_CHECKLIST.md](../docs/COMPONENT_CHECKLIST.md):

- [ ] Package created at `packages/components/select/` with `'use client';` in `src/index.ts`
- [ ] Reuses `@ideasui/chip` via `workspace:*` for multiple-selection tags (valid DAG composition)
- [ ] Full `InputField` prop parity (`variant`, `labelVariant`, `size`, `shadow`, `label`, `placeholder`, `description`, `errorMessage`, `startContent`, `endContent`, `classNames`, `slotProps`)
- [ ] Single & multiple selection modes verified
- [ ] `defaultOpen`, `isOpen`, `onOpenChange`, `placement`, and `shouldFlip` (bottom → top auto-flip) verified
- [ ] `labelScope` and `valueScope` (string key and function getter) verified
- [ ] Recipe & `@layer components` CSS created at `packages/core/theme/src/recipes/select/` and imported in `recipes/index.css`
- [ ] Registered in `packages/core/react/package.json` + `src/index.ts` and linked via `pnpm install --offline`
- [ ] Registered in `scripts/props-extractor/props-extractor.config.mjs` and extracted via `pnpm extract:props`
- [ ] Registered in `meta.json`, `components/index.mdx`, `components-registry.ts`, `thumbnail-previews.tsx`, `components-bem.ts`, and `showcase/index.ts`
- [ ] MDX page created at `apps/docs/content/react/components/(inputs)/select.mdx`
- [ ] Storybook stories created using `@storybook/react-vite`
- [ ] Builds (`@ideasui/theme`, `@ideasui/select`, `@ideasui/styles`, `@ideasui/react`), `eslint --max-warnings=0`, typecheck, and `vitest-axe` pass cleanly
