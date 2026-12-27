# Table (Basic) Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `Table` + `TableHeader` + `TableBody` + `TableFooter` + `TableRow` + `TableHead` + `TableCell` + `TableCaption` (Compound + Single Component Shorthand)
- **Package:** `@ideasui/table`
- **Directory:** `packages/components/table/`
- **Primary Exports:** `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption` (plus dot-notation `Table.Header`, `Table.Body`, `Table.Footer`, `Table.Row`, `Table.Head`, `Table.Cell`, `Table.Caption`)
- **Category:** Data Display
- **Recipe Location:** `packages/core/theme/src/recipes/table/table.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/table/table.css`

### Purpose

`Table` displays structured tabular data using semantic HTML (`<table>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th>`, `<td>`, `<caption>`) wrapped in a horizontally scrollable container. This **Basic Table** intentionally focuses on clean presentation, responsive overflow, and accessible markup — composable with `@ideasui/pagination`, `@ideasui/chip`, `@ideasui/badge`, `@ideasui/avatar`, `@ideasui/spinner`, and `@ideasui/dropdown-menu`.

> Advanced DataGrid features (sorting, column pinning, virtualization, inline editing, row drag-and-drop) are intentionally out of scope for `@ideasui/table` and belong in a future composite package.

Key Features:

- **Compound + Single Component (Shorthand) APIs** — pass `columns`, `rows`, `caption` directly to `<Table />` **or** compose `<Table.Header>`, `<Table.Body>`, `<Table.Row>`, `<Table.Head>`, `<Table.Cell>`, `<Table.Footer>`, `<Table.Caption>` manually
- **Responsive scroll wrapper** — horizontal overflow container (`overflow-x-auto`) with crisp focus indicator for keyboard scrolling
- **Visual variants** — `default` (subtle row dividers), `bordered` (full cell borders), `striped` (alternating row tint), `minimal` (borderless clean surface)
- **Density sizes** — `sm` (compact), `md` (default), `lg` (relaxed)
- **Layout options** — `isHoverable`, `isStickyHeader`, `isFullWidth`, `isHeaderHidden`, `emptyContent`
- **Column alignment** — `align`: `'start' | 'center' | 'end'` on `TableHead` / `TableCell` / column config
- **Real IdeasUI OKLCH tokens** — `bg-surface`, `bg-surface-subtle`, `bg-surface-muted`, `border-border-base`, `text-content-primary`, `text-content-secondary`, `data-[focus-visible]:outline-border-focus`
- **`'use client'` SSR-safe entrypoint**
- **Zero-violation `vitest-axe` accessibility testing**

---

## 2. Package Architecture & Directory Map

```
packages/components/table/
├── src/
│   ├── table.tsx               ← Root Table + scroll wrapper + shorthand rendering + dot-notation
│   ├── table-header.tsx        ← Semantic <thead>
│   ├── table-body.tsx          ← Semantic <tbody>
│   ├── table-footer.tsx        ← Semantic <tfoot>
│   ├── table-row.tsx           ← Semantic <tr>
│   ├── table-head.tsx          ← Semantic <th scope="col">
│   ├── table-cell.tsx          ← Semantic <td>
│   ├── table-caption.tsx       ← Semantic <caption>
│   ├── table-context.ts        ← TableContext + required hook
│   ├── table.types.ts          ← Full TypeScript interfaces with JSDoc
│   └── index.ts                ← 'use client' barrel export
├── __tests__/
│   └── table.test.tsx          ← Vitest + RTL + vitest-axe
├── stories/
│   └── table.stories.tsx       ← Storybook stories (@storybook/react-vite)
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/table/
├── table.ts                    ← Tailwind Variants tv() slot recipe
├── table.css                   ← @layer components standalone BEM CSS
└── index.ts                    ← Recipe barrel export
```

### Dependency Flow

```
@ideasui/table → @ideasui/theme, @ideasui/utils
@ideasui/react → @ideasui/table (re-export in master barrel)
```

---

## 3. Component Architecture

### Slot Map

| Sub-Component  | `data-slot`     | Default Element | Notes                                             |
| -------------- | --------------- | --------------- | ------------------------------------------------- |
| Wrapper        | `table-wrapper` | `<div>`         | `overflow-x-auto` responsive scroll container     |
| `Table`        | `table`         | `<table>`       | Semantic data table root                          |
| `TableCaption` | `table-caption` | `<caption>`     | Accessible title/summary (`caption-bottom`/`top`) |
| `TableHeader`  | `table-header`  | `<thead>`       | Sticky option via `isStickyHeader`                |
| `TableBody`    | `table-body`    | `<tbody>`       | Main data rows                                    |
| `TableFooter`  | `table-footer`  | `<tfoot>`       | Summary / totals row                              |
| `TableRow`     | `table-row`     | `<tr>`          | Optional hover and selected highlighting          |
| `TableHead`    | `table-head`    | `<th>`          | Defaults `scope="col"`                            |
| `TableCell`    | `table-cell`    | `<td>`          | Supports `align` (`start`, `center`, `end`)       |

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { Chip, Table } from '@ideasui/react';

// 1. Single Component (Shorthand)
<Table
  caption="Recent team members"
  isHoverable
  columns={[
    { key: 'name', label: 'Name' },
    { key: 'role', label: 'Role' },
    { key: 'status', label: 'Status', align: 'end' },
  ]}
  rows={[
    { id: '1', name: 'Ava Patel', role: 'Design Lead', status: <Chip color="success" size="sm">Active</Chip> },
    { id: '2', name: 'Liam Chen', role: 'Engineer', status: <Chip color="warning" size="sm">Invited</Chip> },
  ]}
/>

// 2. Compound API (Full Control)
<Table variant="striped" size="md" isHoverable>
  <Table.Caption>Monthly invoice summary</Table.Caption>
  <Table.Header>
    <Table.Row>
      <Table.Head>Invoice</Table.Head>
      <Table.Head>Status</Table.Head>
      <Table.Head align="end">Amount</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    <Table.Row>
      <Table.Cell>INV-001</Table.Cell>
      <Table.Cell>Paid</Table.Cell>
      <Table.Cell align="end">$250.00</Table.Cell>
    </Table.Row>
  </Table.Body>
  <Table.Footer>
    <Table.Row>
      <Table.Cell colSpan={2}>Total</Table.Cell>
      <Table.Cell align="end">$250.00</Table.Cell>
    </Table.Row>
  </Table.Footer>
</Table>
```

### TypeScript Definition (`table.types.ts`)

```tsx
import type { Key, ReactNode, TableHTMLAttributes } from 'react';

export type TableVariant = 'default' | 'bordered' | 'striped' | 'minimal';
export type TableSize = 'sm' | 'md' | 'lg';
export type TableAlign = 'start' | 'center' | 'end';

export interface TableColumnDef<TRow = Record<string, ReactNode>> {
  /** Unique column key matching property on each row object. */
  readonly key: string;
  /** Visible column header label. */
  readonly label: ReactNode;
  /** Horizontal cell alignment. @default 'start' */
  readonly align?: TableAlign;
  /** Optional custom cell renderer. */
  readonly render?: (row: TRow, rowIndex: number) => ReactNode;
}

export interface TableRowData extends Record<string, ReactNode> {
  /** Unique row identifier. */
  readonly id: Key;
}

export interface TableClassNames {
  readonly wrapper?: string;
  readonly table?: string;
  readonly caption?: string;
  readonly header?: string;
  readonly body?: string;
  readonly footer?: string;
  readonly row?: string;
  readonly head?: string;
  readonly cell?: string;
}

export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  /** Visual table framing variant. @default 'default' */
  readonly variant?: TableVariant;
  /** Cell padding and font-size density preset. @default 'md' */
  readonly size?: TableSize;
  /** Highlights rows on pointer hover. @default false */
  readonly isHoverable?: boolean;
  /** Keeps `<thead>` pinned while scrolling vertically. @default false */
  readonly isStickyHeader?: boolean;
  /** Stretches table to fill wrapper width. @default true */
  readonly isFullWidth?: boolean;
  /** Shorthand column definitions. */
  readonly columns?: readonly TableColumnDef[];
  /** Shorthand row objects. */
  readonly rows?: readonly TableRowData[];
  /** Shorthand caption text rendered in `TableCaption`. */
  readonly caption?: ReactNode;
  /** Fallback content rendered when `rows` is empty. */
  readonly emptyContent?: ReactNode;
  /** Slot class name overrides. */
  readonly classNames?: TableClassNames;
}
```

---

## 5. Accessibility Requirements (WCAG 2.1 AA)

- Uses native semantic HTML (`<table>`, `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th>`, `<td>`)
- `TableHead` defaults to `scope="col"` (supports `scope="row"` for row headers)
- Logical alignment utilities (`text-start`, `text-center`, `text-end`) for RTL compatibility
- Scroll wrapper supports horizontal keyboard scrolling on narrow viewports with visible focus styling
- `emptyContent` renders inside a spanning `<td colSpan={columns.length}>` cell so table structure remains valid
- High-contrast borders and row hover tints using OKLCH semantic tokens
- Must pass `vitest-axe` with **zero violations** (default, striped, bordered, empty, and footer variants)

---

## 6. Docs Showcases (`apps/docs/showcase/table/`)

| Demo Key              | File                      | Description                                           |
| --------------------- | ------------------------- | ----------------------------------------------------- |
| `table-default`       | `table/default.tsx`       | Basic compound table with header, body, and caption   |
| `table-shorthand`     | `table/shorthand.tsx`     | Single Component (Shorthand) with `columns` + `rows`  |
| `table-variants`      | `table/variants.tsx`      | `default`, `bordered`, `striped`, and `minimal`       |
| `table-sizes`         | `table/sizes.tsx`         | `sm`, `md`, and `lg` density presets                  |
| `table-hoverable`     | `table/hoverable.tsx`     | Interactive row hover highlighting                    |
| `table-footer`        | `table/footer.tsx`        | Summary totals row using `Table.Footer`               |
| `table-sticky-header` | `table/sticky-header.tsx` | Vertically scrollable container with pinned `<thead>` |
| `table-empty`         | `table/empty.tsx`         | Empty state using `emptyContent`                      |
| `table-rich-cells`    | `table/rich-cells.tsx`    | Composed with `Avatar`, `Chip`, `Badge`, and `Button` |
| `table-responsive`    | `table/responsive.tsx`    | Horizontal scroll overflow on narrow containers       |

---

## 7. Definition of Done Checklist

Follow [COMPONENT_CHECKLIST.md](../docs/COMPONENT_CHECKLIST.md):

- [ ] Package created at `packages/components/table/` with `'use client';` in `src/index.ts`
- [ ] Compound dot-notation + named exports + **Single Component (Shorthand)** (`columns`, `rows`, `caption`, `emptyContent`)
- [ ] Added to `packages/core/react/package.json` + `src/index.ts` and linked via `pnpm install --offline`
- [ ] Recipe & `@layer components` CSS created at `packages/core/theme/src/recipes/table/` and imported in `recipes/index.css`
- [ ] Registered in `scripts/props-extractor/props-extractor.config.mjs` and extracted via `pnpm extract:props`
- [ ] Registered in `meta.json`, `components/index.mdx`, `components-registry.ts`, `thumbnail-previews.tsx`, `components-bem.ts`, and `showcase/index.ts`
- [ ] MDX page created at `apps/docs/content/react/components/(data-display)/table.mdx`
- [ ] Storybook stories created using `@storybook/react-vite`
- [ ] Builds (`@ideasui/theme`, `@ideasui/table`, `@ideasui/styles`, `@ideasui/react`), `eslint --max-warnings=0`, typecheck, and `vitest-axe` pass cleanly
