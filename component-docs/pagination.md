# Pagination Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `Pagination` + `PaginationList` + `PaginationItem` + `PaginationPrevious` + `PaginationNext` + `PaginationFirst` + `PaginationLast` + `PaginationEllipsis` + `PaginationInfo` (Compound + Single Component Shorthand)
- **Package:** `@ideasui/pagination`
- **Directory:** `packages/components/pagination/`
- **Primary Exports:** `Pagination`, `PaginationList`, `PaginationItem`, `PaginationPrevious`, `PaginationNext`, `PaginationFirst`, `PaginationLast`, `PaginationEllipsis`, `PaginationInfo` (plus dot-notation `Pagination.List`, `Pagination.Item`, `Pagination.Previous`, `Pagination.Next`, `Pagination.First`, `Pagination.Last`, `Pagination.Ellipsis`, `Pagination.Info`)
- **Category:** Navigation
- **Recipe Location:** `packages/core/theme/src/recipes/pagination/pagination.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/pagination/pagination.css`

### Purpose

`Pagination` lets users navigate across multi-page datasets, tables, search results, or feeds with predictable truncation (`siblings` + `boundaries`), accessible landmarks, and optional link routing. It supports both a concise **Single Component (Shorthand)** API (`<Pagination total={10} />`) and a composable **Compound** API for custom layouts.

Key Features:

- **Compound + Single Component (Shorthand) APIs** — pass `total`, `page`, `defaultPage`, `onChange`, `siblings`, `boundaries`, `showControls`, `showEdges` directly to `<Pagination />` **or** compose `<Pagination.List>`, `<Pagination.Item>`, `<Pagination.Previous>`, `<Pagination.Next>`, `<Pagination.Ellipsis>`, `<Pagination.Info>` manually
- **Controlled & uncontrolled** — `page` + `onChange` or `defaultPage`
- **Smart range truncation** — configurable `siblings` (default `1`) and `boundaries` (default `1`) with accessible ellipsis indicators
- **Visual variants** — `solid` (default), `flat`, `outline`, `ghost`
- **Color presets** — `primary` (default), `secondary`, `tertiary`, `neutral`
- **Size & radius scales** — sizes `sm`, `md`, `lg`; radius `none`, `sm`, `md`, `lg`, `full`
- **Compact & summary modes** — `isCompact` (grouped bar without gaps) and optional `showInfo` / `Pagination.Info` (e.g. `"Showing 1–10 of 120"`)
- **Navigation links or buttons** — supports button actions (`onChange`) or real `<a>` links via `getHref={(page) => ...}`
- **Loop & disabled controls** — `loop` wraps first ↔ last; `isDisabled` disables the whole bar cleanly
- **Full WCAG 2.1 AA accessibility** — `<nav aria-label="Pagination">`, `aria-current="page"`, explicit `aria-label` on controls, `aria-hidden="true"` on ellipsis, keyboard navigation
- **Real IdeasUI OKLCH tokens** — `bg-primary`, `text-on-primary`, `bg-surface-muted`, `border-border-base`, `text-content-primary`, `data-[focus-visible]:outline-border-focus`
- **`'use client'` SSR-safe entrypoint**
- **Zero-violation `vitest-axe` accessibility testing**

---

## 2. Package Architecture & Directory Map

```
packages/components/pagination/
├── src/
│   ├── pagination.tsx            ← Root Pagination + shorthand rendering + dot-notation attachments
│   ├── pagination-list.tsx       ← Semantic <ul> container
│   ├── pagination-item.tsx       ← Page button / anchor (aria-current="page")
│   ├── pagination-controls.tsx   ← Previous, Next, First, Last buttons
│   ├── pagination-ellipsis.tsx   ← Accessible ellipsis indicator
│   ├── pagination-info.tsx       ← Optional range summary text
│   ├── pagination-range.ts       ← Pure range calculation helper (unit-tested)
│   ├── pagination-context.ts     ← PaginationContext + required hook
│   ├── pagination.types.ts       ← Full TypeScript interfaces with JSDoc
│   └── index.ts                  ← 'use client' barrel export
├── __tests__/
│   └── pagination.test.tsx       ← Vitest + RTL + vitest-axe
├── stories/
│   └── pagination.stories.tsx    ← Storybook stories (@storybook/react-vite)
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/pagination/
├── pagination.ts                 ← Tailwind Variants tv() slot recipe
├── pagination.css                ← @layer components standalone BEM CSS
└── index.ts                      ← Recipe barrel export
```

### Dependency Flow

```
@ideasui/pagination → @ideasui/theme, @ideasui/utils
@ideasui/react      → @ideasui/pagination (re-export in master barrel)
```

---

## 3. Component Architecture

### Slot Map

| Sub-Component        | `data-slot`           | Default Element  | Notes                                         |
| -------------------- | --------------------- | ---------------- | --------------------------------------------- |
| `Pagination`         | `pagination`          | `<nav>`          | `aria-label="Pagination"` landmark            |
| `PaginationList`     | `pagination-list`     | `<ul>`           | Horizontal flex container                     |
| `PaginationItem`     | `pagination-item`     | `<button>`/`<a>` | `aria-current="page"` when active             |
| `PaginationPrevious` | `pagination-previous` | `<button>`/`<a>` | `aria-label="Previous page"`                  |
| `PaginationNext`     | `pagination-next`     | `<button>`/`<a>` | `aria-label="Next page"`                      |
| `PaginationFirst`    | `pagination-first`    | `<button>`/`<a>` | `aria-label="First page"`                     |
| `PaginationLast`     | `pagination-last`     | `<button>`/`<a>` | `aria-label="Last page"`                      |
| `PaginationEllipsis` | `pagination-ellipsis` | `<li>`           | `aria-hidden="true"`, non-interactive         |
| `PaginationInfo`     | `pagination-info`     | `<p>`            | Optional range summary (`aria-live="polite"`) |

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { Pagination } from '@ideasui/react';

// 1. Single Component (Shorthand)
<Pagination
  total={20}
  defaultPage={5}
  siblings={1}
  boundaries={1}
  showControls
  showEdges
  variant="outline"
  color="primary"
  onChange={(page) => console.log('Page:', page)}
/>

// 2. Compound API (Full Control)
<Pagination aria-label="Search results pagination" total={10} page={page} onChange={setPage}>
  <Pagination.Info>Page {page} of 10</Pagination.Info>
  <Pagination.List>
    <Pagination.Previous />
    <Pagination.Item page={1} />
    <Pagination.Ellipsis />
    <Pagination.Item page={page} isActive />
    <Pagination.Ellipsis />
    <Pagination.Item page={10} />
    <Pagination.Next />
  </Pagination.List>
</Pagination>
```

### TypeScript Definition (`pagination.types.ts`)

```tsx
import type { HTMLAttributes, ReactNode } from 'react';

export type PaginationVariant = 'solid' | 'flat' | 'outline' | 'ghost';
export type PaginationColor = 'primary' | 'secondary' | 'tertiary' | 'neutral';
export type PaginationSize = 'sm' | 'md' | 'lg';
export type PaginationRadius = 'none' | 'sm' | 'md' | 'lg' | 'full';

export interface PaginationClassNames {
  readonly base?: string;
  readonly list?: string;
  readonly item?: string;
  readonly active?: string;
  readonly control?: string;
  readonly ellipsis?: string;
  readonly info?: string;
}

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  /** Total number of pages (1-indexed). */
  readonly total: number;
  /** Controlled active page (1-indexed). */
  readonly page?: number;
  /** Uncontrolled initial active page. @default 1 */
  readonly defaultPage?: number;
  /** Fired when active page changes. */
  readonly onChange?: (page: number) => void;
  /** Number of sibling pages displayed on each side of current page. @default 1 */
  readonly siblings?: number;
  /** Number of boundary pages displayed at start and end. @default 1 */
  readonly boundaries?: number;
  /** Show Previous and Next buttons. @default true */
  readonly showControls?: boolean;
  /** Show First and Last page jump buttons. @default false */
  readonly showEdges?: boolean;
  /** Render items in a joined compact group without gaps. @default false */
  readonly isCompact?: boolean;
  /** Wrap around from last page to first and vice versa. @default false */
  readonly loop?: boolean;
  /** Disable all pagination controls. @default false */
  readonly isDisabled?: boolean;
  /** Visual button style variant. @default 'solid' */
  readonly variant?: PaginationVariant;
  /** Active page semantic color. @default 'primary' */
  readonly color?: PaginationColor;
  /** Button size preset. @default 'md' */
  readonly size?: PaginationSize;
  /** Corner radius preset. @default 'md' */
  readonly radius?: PaginationRadius;
  /** Optional URL builder to render page controls as `<a>` links. */
  readonly getHref?: (page: number) => string;
  /** Accessible navigation landmark label. @default 'Pagination' */
  readonly 'aria-label'?: string;
  /** Slot class name overrides. */
  readonly classNames?: PaginationClassNames;
  /** Optional compound children. */
  readonly children?: ReactNode;
}
```

---

## 5. Accessibility Requirements (WCAG 2.1 AA)

- Wrapped in `<nav aria-label="Pagination">` containing a semantic `<ul>` / `<li>` list
- Active page item sets `aria-current="page"`
- Each page item has a clear accessible name (e.g. `aria-label="Page 3"` or `"Go to page 3"`, `"Current page, page 3"`)
- Controls include explicit labels: `"First page"`, `"Previous page"`, `"Next page"`, `"Last page"`
- Disabled boundary controls set `disabled` (or `aria-disabled="true"` for anchor links) and cannot be clicked
- Ellipsis items use `aria-hidden="true"` inside `<li role="presentation">` so screen readers announce clean page items
- Visible focus ring via `data-[focus-visible]:outline-border-focus` (never remove outline)
- Must pass `vitest-axe` with **zero violations** (default, compact, links, and disabled states)

---

## 6. Docs Showcases (`apps/docs/showcase/pagination/`)

| Demo Key                | File                        | Description                                                  |
| ----------------------- | --------------------------- | ------------------------------------------------------------ |
| `pagination-default`    | `pagination/default.tsx`    | Basic shorthand pagination                                   |
| `pagination-compound`   | `pagination/compound.tsx`   | Compound API with `Info`, `List`, `Previous`, `Item`, `Next` |
| `pagination-variants`   | `pagination/variants.tsx`   | `solid`, `flat`, `outline`, `ghost`                          |
| `pagination-colors`     | `pagination/colors.tsx`     | `primary`, `secondary`, `tertiary`, `neutral`                |
| `pagination-sizes`      | `pagination/sizes.tsx`      | `sm`, `md`, and `lg` presets                                 |
| `pagination-radius`     | `pagination/radius.tsx`     | `none`, `sm`, `md`, `lg`, and `full`                         |
| `pagination-controls`   | `pagination/controls.tsx`   | With `showControls`, `showEdges`, and `loop`                 |
| `pagination-compact`    | `pagination/compact.tsx`    | Joined compact toolbar layout                                |
| `pagination-siblings`   | `pagination/siblings.tsx`   | Custom `siblings` and `boundaries` truncation                |
| `pagination-controlled` | `pagination/controlled.tsx` | Controlled `page` + `onChange` with live range info          |
| `pagination-links`      | `pagination/links.tsx`      | Anchor-link pagination via `getHref`                         |
| `pagination-disabled`   | `pagination/disabled.tsx`   | Disabled state across variants                               |

---

## 7. Definition of Done Checklist

Follow [COMPONENT_CHECKLIST.md](../docs/COMPONENT_CHECKLIST.md):

- [ ] Package created at `packages/components/pagination/` with `'use client';` in `src/index.ts`
- [ ] Compound dot-notation + named exports + **Single Component (Shorthand)** (`total`, `page`, `onChange`, `siblings`, `boundaries`, `showControls`, `showEdges`)
- [ ] Pure `getPaginationRange` utility covered by unit tests (no truncation, left, right, both sides)
- [ ] Added to `packages/core/react/package.json` + `src/index.ts` and linked via `pnpm install --offline`
- [ ] Recipe & `@layer components` CSS created at `packages/core/theme/src/recipes/pagination/` and imported in `recipes/index.css`
- [ ] Registered in `scripts/props-extractor/props-extractor.config.mjs` and extracted via `pnpm extract:props`
- [ ] Registered in `meta.json`, `components/index.mdx`, `components-registry.ts`, `thumbnail-previews.tsx`, `components-bem.ts`, and `showcase/index.ts`
- [ ] MDX page created at `apps/docs/content/react/components/(navigation)/pagination.mdx`
- [ ] Storybook stories created using `@storybook/react-vite`
- [ ] Builds (`@ideasui/theme`, `@ideasui/pagination`, `@ideasui/styles`, `@ideasui/react`), `eslint --max-warnings=0`, typecheck, and `vitest-axe` pass cleanly
