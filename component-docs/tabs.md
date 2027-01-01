# Tabs Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `Tabs` + `TabList` + `Tab` + `TabPanel` (Compound)
- **Package:** `@ideasui/tabs`
- **Directory:** `packages/components/tabs/`
- **Primary Exports:** `Tabs`, `TabList`, `Tab`, `TabPanel` (plus dot-notation `Tabs.List`, `Tabs.Tab`, `Tabs.Panel`)
- **Category:** Navigation / Composition
- **Recipe Location:** `packages/core/theme/src/recipes/tabs/tabs.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/tabs/tabs.css`

### Purpose

`Tabs` organizes related content into separate switchable views within the same context. Built on React Aria's `Tabs` / `TabList` / `Tab` / `TabPanel` primitives, it supports horizontal and vertical orientations, 4 modern visual variants (`underline`, `solid`, `bordered`, `light`), keyboard arrow navigation, controlled/uncontrolled state, leading/trailing icons, counts, and full WCAG 2.1 AA compliance.

Key Features:

- **Compound + Shorthand exports** — `<Tabs.List>`, `<Tabs.Tab>`, `<Tabs.Panel>` or standalone `TabList`, `Tab`, `TabPanel`
- **Visual variants** — `solid` (segmented pill), `underline`, `bordered`, `light`
- **Color schemes** — `primary`, `neutral`, `success`, `warning`, `danger`
- **Size scale** — `sm`, `md`, `lg`
- **Orientation** — `horizontal` (default) or `vertical`
- **Controlled & uncontrolled** — `selectedKey` + `onSelectionChange` or `defaultSelectedKey`
- **Full-width mode** — `fullWidth` evenly stretches tabs across the container
- **Disabled state** — disable entire `Tabs` or individual `Tab`s via `disabledKeys` / `isDisabled`
- **Automatic keyboard activation** — ArrowLeft/ArrowRight (horizontal), ArrowUp/ArrowDown (vertical), Home/End
- **Real IdeasUI OKLCH tokens** — `bg-surface`, `bg-surface-muted`, `bg-primary`, `text-on-primary`, `border-border-base`, `outline-border-focus`
- **`'use client'` SSR-safe entrypoint**
- **Zero-violation `vitest-axe` accessibility testing**

---

## 2. Package Architecture & Directory Map

```
packages/components/tabs/
├── src/
│   ├── tabs.tsx               ← Root Tabs + compound dot-notation attachments
│   ├── tab-list.tsx           ← TabList slot
│   ├── tab.tsx                ← Tab button slot
│   ├── tab-panel.tsx          ← TabPanel content slot
│   ├── tabs-context.ts        ← TabsContext + hooks
│   ├── tabs.types.ts          ← Full TypeScript interfaces with JSDoc
│   └── index.ts               ← 'use client' barrel export
├── __tests__/
│   └── tabs.test.tsx          ← Vitest + RTL + vitest-axe
├── stories/
│   └── tabs.stories.tsx       ← Storybook stories
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/tabs/
├── tabs.ts                    ← Tailwind Variants tv() slot recipe
├── tabs.css                   ← @layer components standalone BEM CSS
└── index.ts                   ← Recipe barrel export
```

### Dependency Flow

```
@ideasui/tabs  → @ideasui/theme, @ideasui/utils, react-aria-components
@ideasui/react → @ideasui/tabs (re-export in master barrel)
```

---

## 3. Component Architecture

### Slot Map

| Sub-Component | `data-slot` | Default Element         | Notes                               |
| ------------- | ----------- | ----------------------- | ----------------------------------- |
| `Tabs`        | `tabs`      | `<div>`                 | Root wrapper (`react-aria` `Tabs`)  |
| `TabList`     | `tab-list`  | `<div role="tablist">`  | Scrollable container for tabs       |
| `Tab`         | `tab`       | `<button role="tab">`   | Interactive tab trigger             |
| `TabPanel`    | `tab-panel` | `<div role="tabpanel">` | Content region linked to active tab |

### Anatomy

```
Tabs (data-slot="tabs", data-orientation)
├── TabList (data-slot="tab-list", role="tablist")
│   ├── Tab (data-slot="tab", role="tab", aria-selected="true")
│   ├── Tab (data-slot="tab", role="tab", aria-selected="false")
│   └── Tab (data-slot="tab", role="tab", aria-disabled="true")
├── TabPanel (data-slot="tab-panel", role="tabpanel")
└── TabPanel (unmounted or hidden when inactive)
```

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { Tabs, TabList, Tab, TabPanel } from '@ideasui/react';

// Compound dot notation (recommended)
<Tabs defaultSelectedKey="overview" variant="underline">
  <Tabs.List aria-label="Project sections">
    <Tabs.Tab id="overview">Overview</Tabs.Tab>
    <Tabs.Tab id="analytics">Analytics</Tabs.Tab>
    <Tabs.Tab id="settings">Settings</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel id="overview">Overview content...</Tabs.Panel>
  <Tabs.Panel id="analytics">Analytics content...</Tabs.Panel>
  <Tabs.Panel id="settings">Settings content...</Tabs.Panel>
</Tabs>;

// Controlled segmented control
const [selected, setSelected] = useState<Key>('month');
<Tabs color="primary" selectedKey={selected} variant="solid" onSelectionChange={setSelected}>
  <TabList aria-label="Billing interval">
    <Tab id="month">Monthly</Tab>
    <Tab id="year">Yearly</Tab>
  </TabList>
  <TabPanel id="month">Monthly pricing...</TabPanel>
  <TabPanel id="year">Yearly pricing (save 20%)...</TabPanel>
</Tabs>;
```

### TypeScript Definition (`tabs.types.ts`)

```tsx
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { Key } from 'react-aria-components';

export type TabsVariant = 'solid' | 'underline' | 'bordered' | 'light';
export type TabsColor = 'primary' | 'neutral' | 'success' | 'warning' | 'danger';
export type TabsSize = 'sm' | 'md' | 'lg';
export type TabsOrientation = 'horizontal' | 'vertical';

export interface TabsClassNames {
  readonly base?: string;
  readonly list?: string;
  readonly tab?: string;
  readonly panel?: string;
}

export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  /** Visual variant. @default 'solid' */
  readonly variant?: TabsVariant;
  /** Semantic color scheme. @default 'primary' */
  readonly color?: TabsColor;
  /** Size scale. @default 'md' */
  readonly size?: TabsSize;
  /** Layout orientation. @default 'horizontal' */
  readonly orientation?: TabsOrientation;
  /** Controlled active tab ID. */
  readonly selectedKey?: Key;
  /** Initial active tab ID (uncontrolled). */
  readonly defaultSelectedKey?: Key;
  /** Fired when active tab changes. */
  readonly onSelectionChange?: (key: Key) => void;
  /** Tab IDs that are individually disabled. */
  readonly disabledKeys?: Iterable<Key>;
  /** Stretches tabs equally across the full width. @default false */
  readonly fullWidth?: boolean;
  /** Disables the entire Tabs control. @default false */
  readonly isDisabled?: boolean;
  /** Slot class name overrides. */
  readonly classNames?: TabsClassNames;
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly children?: ReactNode;
}

export interface TabProps extends HTMLAttributes<HTMLDivElement> {
  /** Unique identifier matching its paired `TabPanel`. */
  readonly id: Key;
  /** Optional leading icon or badge. */
  readonly startContent?: ReactNode;
  /** Optional trailing icon or count. */
  readonly endContent?: ReactNode;
  /** Disables this specific tab. @default false */
  readonly isDisabled?: boolean;
  readonly className?: string;
  readonly children?: ReactNode;
}

export interface TabPanelProps extends HTMLAttributes<HTMLDivElement> {
  /** Unique identifier matching its paired `Tab`. */
  readonly id: Key;
  readonly className?: string;
  readonly children?: ReactNode;
}
```

### API Reference Table (`apps/docs/lib/docs/components-props.ts`)

| Component  | Prop                 | Type                                                           | Default        | Description                |
| ---------- | -------------------- | -------------------------------------------------------------- | -------------- | -------------------------- |
| `Tabs`     | `variant`            | `'solid' \| 'underline' \| 'bordered' \| 'light'`              | `'solid'`      | Visual style variant       |
| `Tabs`     | `color`              | `'primary' \| 'neutral' \| 'success' \| 'warning' \| 'danger'` | `'primary'`    | Active indicator color     |
| `Tabs`     | `size`               | `'sm' \| 'md' \| 'lg'`                                         | `'md'`         | Tab padding and typography |
| `Tabs`     | `orientation`        | `'horizontal' \| 'vertical'`                                   | `'horizontal'` | Layout axis                |
| `Tabs`     | `selectedKey`        | `Key`                                                          | `undefined`    | Controlled active key      |
| `Tabs`     | `defaultSelectedKey` | `Key`                                                          | `undefined`    | Uncontrolled initial key   |
| `Tabs`     | `onSelectionChange`  | `(key: Key) => void`                                           | `undefined`    | Selection callback         |
| `Tabs`     | `disabledKeys`       | `Iterable<Key>`                                                | `undefined`    | Disabled tab keys          |
| `Tabs`     | `fullWidth`          | `boolean`                                                      | `false`        | Full-width equal tabs      |
| `Tabs`     | `isDisabled`         | `boolean`                                                      | `false`        | Disables all tabs          |
| `Tab`      | `id`                 | `Key`                                                          | **required**   | Matches `TabPanel` `id`    |
| `Tab`      | `startContent`       | `ReactNode`                                                    | `undefined`    | Leading icon/element       |
| `Tab`      | `endContent`         | `ReactNode`                                                    | `undefined`    | Trailing icon/count        |
| `TabPanel` | `id`                 | `Key`                                                          | **required**   | Matches `Tab` `id`         |

---

## 5. Design Tokens & Recipe (`packages/core/theme/src/recipes/tabs/tabs.ts`)

```tsx
import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

export const tabs = tv({
  slots: {
    base: 'ideasui-tabs flex w-full gap-4',
    list: 'ideasui-tabs__list relative flex shrink-0 items-center',
    tab: [
      'ideasui-tabs__tab relative inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap font-medium',
      'text-content-secondary transition-all duration-150 select-none',
      'hover:text-content-primary',
      'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-2',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
    ],
    panel: 'ideasui-tabs__panel text-content-primary flex-1 outline-none',
  },

  variants: {
    orientation: {
      horizontal: {
        base: 'flex-col',
        list: 'flex-row overflow-x-auto',
      },
      vertical: {
        base: 'flex-row items-start',
        list: 'flex-col items-stretch',
      },
    },

    variant: {
      solid: {
        list: 'bg-surface-muted gap-1 rounded-xl p-1',
        tab: 'rounded-lg data-[selected]:bg-surface data-[selected]:text-content-primary data-[selected]:shadow-xs',
      },
      underline: {
        list: 'border-border-base gap-4 border-b',
        tab: 'rounded-none border-b-2 border-transparent pb-2.5 -mb-px data-[selected]:text-primary data-[selected]:border-primary',
      },
      bordered: {
        list: 'border-border-base bg-surface gap-1 rounded-xl border p-1',
        tab: 'rounded-lg data-[selected]:bg-primary data-[selected]:text-on-primary',
      },
      light: {
        list: 'gap-1',
        tab: 'rounded-lg data-[selected]:bg-primary-subtle data-[selected]:text-primary',
      },
    },

    size: {
      sm: { tab: 'px-3 py-1.5 text-xs' },
      md: { tab: 'px-4 py-2 text-sm' },
      lg: { tab: 'px-5 py-2.5 text-base' },
    },

    fullWidth: {
      true: {
        list: 'w-full',
        tab: 'flex-1',
      },
    },
  },

  defaultVariants: {
    variant: 'solid',
    size: 'md',
    orientation: 'horizontal',
    fullWidth: false,
  },
});

export type TabsVariants = VariantProps<typeof tabs>;
export type TabsSlots = keyof ReturnType<typeof tabs>;
export type TabsReturnType = ReturnType<typeof tabs>;
```

---

## 6. Standalone BEM CSS (`packages/core/theme/src/recipes/tabs/tabs.css`)

```css
@layer components {
  .ideasui-tabs {
    @apply flex w-full gap-4;
  }

  .ideasui-tabs[data-orientation='horizontal'] {
    @apply flex-col;
  }

  .ideasui-tabs[data-orientation='vertical'] {
    @apply flex-row items-start;
  }

  .ideasui-tabs__list {
    @apply relative flex shrink-0 items-center;
  }

  .ideasui-tabs__tab {
    @apply text-content-secondary hover:text-content-primary focus-visible:outline-border-focus relative inline-flex cursor-pointer items-center justify-center gap-2 font-medium whitespace-nowrap transition-all duration-150 select-none focus-visible:outline-2 focus-visible:outline-offset-2;
  }

  .ideasui-tabs__tab[data-disabled] {
    @apply pointer-events-none opacity-50;
  }

  .ideasui-tabs__panel {
    @apply text-content-primary flex-1 outline-none;
  }

  @media (prefers-reduced-motion: reduce) {
    .ideasui-tabs__tab {
      transition: none;
    }
  }
}
```

---

## 7. Accessibility Requirements (WCAG 2.1 AA)

- Built on **React Aria** `Tabs` implementing the full WAI-ARIA Tabs pattern
- `TabList` requires an `aria-label` (or `aria-labelledby`) for screen readers
- Arrow keys move selection between tabs (`ArrowLeft`/`ArrowRight` in horizontal, `ArrowUp`/`ArrowDown` in vertical); `Home` and `End` jump to first/last tab
- Active tab sets `aria-selected="true"` and roving `tabIndex={0}` (inactive tabs `tabIndex={-1}`)
- `TabPanel` links automatically to its paired `Tab` via `aria-labelledby`
- Focus ring uses `---ideasui-color-border-focus` via `:focus-visible`
- Must pass `vitest-axe` with zero violations

---

## 8. Docs Showcases (`apps/docs/showcase/tabs/`)

| Demo Key          | File                  | Description                                          |
| ----------------- | --------------------- | ---------------------------------------------------- |
| `tabs-default`    | `tabs/default.tsx`    | Basic 3-tab horizontal layout                        |
| `tabs-variants`   | `tabs/variants.tsx`   | `solid`, `underline`, `bordered`, `light`            |
| `tabs-colors`     | `tabs/colors.tsx`     | `primary`, `neutral`, `success`, `warning`, `danger` |
| `tabs-sizes`      | `tabs/sizes.tsx`      | `sm`, `md`, `lg`                                     |
| `tabs-vertical`   | `tabs/vertical.tsx`   | `orientation="vertical"` sidebar settings demo       |
| `tabs-icons`      | `tabs/icons.tsx`      | `startContent` icons + `Chip` count badges           |
| `tabs-controlled` | `tabs/controlled.tsx` | Controlled `selectedKey` + external buttons          |
| `tabs-disabled`   | `tabs/disabled.tsx`   | Individual `disabledKeys` and full `isDisabled`      |

---

## 9. Definition of Done Checklist

- [ ] Package created at `packages/components/tabs/` with `'use client';` in `src/index.ts`
- [ ] Recipe & `@layer components` CSS created at `packages/core/theme/src/recipes/tabs/`
- [ ] Compound dot-notation (`Tabs.List`, `Tabs.Tab`, `Tabs.Panel`) + named exports
- [ ] Re-exported from `@ideasui/react`
- [ ] Arrow key / Home / End keyboard navigation verified
- [ ] `vitest-axe` passes with 0 violations
- [ ] Storybook stories created in `packages/components/tabs/stories/tabs.stories.tsx`
- [ ] Registered in `components-registry.ts`, `components-props.ts`, `components-bem.ts`, `thumbnail-previews.tsx`, `meta.json`, and `showcase/index.ts`
- [ ] MDX page created at `apps/docs/content/react/components/(navigation)/tabs.mdx`
- [ ] `pnpm run typecheck`, `pnpm run lint`, and `pnpm run test` pass cleanly
