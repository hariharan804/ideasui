# Grid Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `Grid` + `GridItem` (Compound / Primitive)
- **Package:** `@ideasui/grid`
- **Directory:** `packages/components/grid/`
- **Primary Exports:** `Grid`, `GridItem`
- **Category:** Layout / Primitive
- **Recipe Location:** `packages/core/theme/src/recipes/grid/grid.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/grid/grid.css`

### Purpose

`Grid` is the two-dimensional layout primitive for IdeasUI applications. It wraps CSS Grid with a typed, token-aware prop API. `GridItem` is the companion child component that controls placement, spanning, and alignment of individual cells within the grid.

Together they cover the full range of grid layouts — equal-column grids, asymmetric layouts, auto-fill responsive grids, named template areas, and explicit row/column placement — without writing a single line of raw CSS.

Key Features:

- `Grid` — CSS Grid container with typed props for columns, rows, gap, alignment, and flow
- `GridItem` — CSS Grid child with typed props for `colSpan`, `rowSpan`, `colStart`, `colEnd`, `rowStart`, `rowEnd`, `area`
- `cols` — number (1–12), `'none'`, or arbitrary template string (`'1fr 2fr 1fr'`)
- `rows` — number (1–6), `'none'`, or arbitrary template string
- `autoFlow` — `row`, `column`, `dense`, `row-dense`, `column-dense`
- `autoCols` / `autoRows` — implicit track sizing (`auto`, `min`, `max`, `fr`)
- `gap`, `gapX`, `gapY` — spacing between cells mapped to design-system scale
- `align` — `align-items` for all cells
- `justify` — `justify-items` for all cells
- `alignContent` — `align-content` for the grid tracks
- `justifyContent` — `justify-content` for the grid tracks
- `isInline` — switches to `inline-grid`
- Full `Box` prop passthrough (`p`, `surface`, `radius`, `shadow`, `w`, `h`, `overflow`, etc.)
- Polymorphic `as` prop on both `Grid` and `GridItem`
- Semantic OKLCH surface tokens — no hardcoded colors or `dark:` prefixes
- `data-slot` attributes for CSS targeting
- Zero-violation `vitest-axe` accessibility testing

### Design Philosophy

`Grid` is a **constraint-respecting layout primitive** — it maps a curated prop API to CSS Grid properties using design-system tokens. It does not enforce a specific grid system (no fixed 12-column assumption). The `cols` prop accepts a number for equal-width columns, or any valid CSS `grid-template-columns` string for full control. This makes it suitable for both simple equal-column grids and complex editorial layouts.

---

## 2. Package Architecture & Directory Map

```
packages/components/grid/
├── src/
│   ├── grid.tsx          ← Grid + GridItem components
│   ├── grid.types.ts     ← Full TypeScript interfaces with JSDoc
│   └── index.ts          ← Barrel export (public API only)
├── __tests__/
│   └── grid.test.tsx     ← Vitest + Testing Library + vitest-axe
├── stories/
│   └── grid.stories.tsx  ← Storybook stories
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/
└── grid.ts               ← Tailwind Variants tv() recipe

packages/core/styles/src/components/
└── grid.css              ← Standalone BEM CSS rules
```

### Dependency Flow

```
@ideasui/grid  → @ideasui/box, @ideasui/theme, @ideasui/utils
@ideasui/react → @ideasui/grid (re-export in master barrel)
```

> **Rule:** `@ideasui/grid` depends on `@ideasui/box` for the polymorphic element and layout prop passthrough. Use `workspace:*` for all internal monorepo dependencies.

---

## 3. Component Architecture

`Grid` is a thin wrapper over `Box` that pre-sets `display="grid"` and resolves grid-specific props. `GridItem` is a `Box` wrapper that applies placement and spanning classes to the child element.

Neither component introduces context — `GridItem` does not need to know about its parent `Grid`. All placement is handled via CSS Grid's native child placement rules.

### Slot Map

| Element         | `data-slot` | Default Element | Notes                     |
| --------------- | ----------- | --------------- | ------------------------- |
| `Grid` root     | `grid`      | `<div>`         | Any element via `as` prop |
| `GridItem` root | `grid-item` | `<div>`         | Any element via `as` prop |

### Anatomy

```
Grid (display: grid container)
├── GridItem (grid child — optional, plain divs also work)
├── GridItem
└── GridItem
```

> `GridItem` is optional — plain `<div>` children work inside `Grid`. Use `GridItem` when you need explicit spanning, placement, or per-cell alignment.

### Usage Patterns

```
Pattern 1 — Equal columns
  <Grid cols={3} gap="6">
    <div>A</div>
    <div>B</div>
    <div>C</div>
  </Grid>

Pattern 2 — Spanning item
  <Grid cols={3} gap="4">
    <GridItem colSpan={2}>Wide</GridItem>
    <div>Narrow</div>
  </Grid>

Pattern 3 — Auto-fill responsive
  <Grid cols="repeat(auto-fill, minmax(240px, 1fr))" gap="6">
    {cards.map((c) => <Card key={c.id} {...c} />)}
  </Grid>

Pattern 4 — Named template areas
  <Grid
    cols="200px 1fr"
    rows="auto 1fr auto"
    areas={`"sidebar header" "sidebar main" "sidebar footer"`}
    gap="4"
    minH="screen"
  >
    <GridItem area="sidebar">Sidebar</GridItem>
    <GridItem area="header">Header</GridItem>
    <GridItem area="main">Main</GridItem>
    <GridItem area="footer">Footer</GridItem>
  </Grid>

Pattern 5 — Asymmetric layout
  <Grid cols="1fr 2fr 1fr" gap="6">
    <div>Left</div>
    <div>Center (2x wide)</div>
    <div>Right</div>
  </Grid>
```

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { Grid, GridItem } from '@ideasui/react';

// Equal columns — number shorthand
<Grid cols={2} gap="6">...</Grid>
<Grid cols={3} gap="6">...</Grid>
<Grid cols={4} gap="4">...</Grid>
<Grid cols={12} gap="4">...</Grid>

// Asymmetric — template string
<Grid cols="1fr 2fr" gap="6">...</Grid>
<Grid cols="200px 1fr" gap="4">...</Grid>
<Grid cols="repeat(3, minmax(0, 1fr))" gap="6">...</Grid>

// Auto-fill responsive
<Grid cols="repeat(auto-fill, minmax(240px, 1fr))" gap="6">
  {items.map((item) => <Card key={item.id} />)}
</Grid>

// Auto-fit responsive
<Grid cols="repeat(auto-fit, minmax(200px, 1fr))" gap="4">
  {items.map((item) => <Card key={item.id} />)}
</Grid>

// Rows
<Grid cols={2} rows={3} gap="4">...</Grid>
<Grid cols={2} rows="auto 1fr auto" gap="4">...</Grid>

// Gap variants
<Grid cols={3} gap="4">...</Grid>
<Grid cols={3} gapX="6" gapY="4">...</Grid>

// Alignment
<Grid cols={3} gap="4" align="center" justify="center">...</Grid>
<Grid cols={3} gap="4" alignContent="start" justifyContent="between">...</Grid>

// Auto flow
<Grid cols={3} gap="4" autoFlow="row">...</Grid>
<Grid cols={3} gap="4" autoFlow="dense">...</Grid>
<Grid cols={3} gap="4" autoFlow="column">...</Grid>

// Auto track sizing
<Grid cols={3} gap="4" autoRows="min">...</Grid>
<Grid cols={3} gap="4" autoCols="fr">...</Grid>

// Inline grid
<Grid cols={3} gap="2" isInline>...</Grid>

// GridItem — spanning
<Grid cols={4} gap="4">
  <GridItem colSpan={2}>Spans 2 columns</GridItem>
  <GridItem colSpan={1}>1 column</GridItem>
  <GridItem colSpan={1}>1 column</GridItem>
  <GridItem colSpan="full">Full width</GridItem>
</Grid>

// GridItem — explicit placement
<Grid cols={3} gap="4">
  <GridItem colStart={2} colEnd={4}>Columns 2–3</GridItem>
  <GridItem rowStart={1} rowEnd={3}>Rows 1–2</GridItem>
</Grid>

// GridItem — named area
<Grid
  cols="200px 1fr"
  rows="60px 1fr 60px"
  areas={`"sidebar header" "sidebar main" "sidebar footer"`}
  minH="screen"
  gap="0"
>
  <GridItem area="sidebar" surface="muted" p="4">Sidebar</GridItem>
  <GridItem area="header" surface="raised" shadow="sm" px="6" py="4">Header</GridItem>
  <GridItem area="main" p="8">Main</GridItem>
  <GridItem area="footer" surface="muted" px="6" py="4">Footer</GridItem>
</Grid>

// GridItem — self-alignment
<Grid cols={3} gap="4" h="48">
  <GridItem alignSelf="start">Top</GridItem>
  <GridItem alignSelf="center">Middle</GridItem>
  <GridItem alignSelf="end">Bottom</GridItem>
</Grid>

// Box prop passthrough on Grid
<Grid cols={3} gap="6" p="8" surface="muted" radius="xl">...</Grid>

// Box prop passthrough on GridItem
<GridItem colSpan={2} p="4" surface="raised" radius="lg" shadow="md">...</GridItem>

// Semantic HTML
<Grid as="ul" cols={3} gap="4" className="list-none p-0 m-0">
  <GridItem as="li">Item 1</GridItem>
  <GridItem as="li">Item 2</GridItem>
  <GridItem as="li">Item 3</GridItem>
</Grid>
```

### TypeScript Definition (`grid.types.ts`)

```tsx
import type { ElementType } from 'react';
import type { BoxProps, BoxSpacing, BoxAlign, BoxJustify } from '@ideasui/box';

export type GridCols = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 'none' | string; // arbitrary CSS grid-template-columns value

export type GridRows = 1 | 2 | 3 | 4 | 5 | 6 | 'none' | string; // arbitrary CSS grid-template-rows value

export type GridSpan =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 'full' // col-span-full / row-span-full
  | 'auto'; // auto placement

export type GridLine = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 'auto';

export type GridAutoFlow = 'row' | 'column' | 'dense' | 'row-dense' | 'column-dense';
export type GridAutoTrack = 'auto' | 'min' | 'max' | 'fr';
export type GridAlignItems = 'start' | 'center' | 'end' | 'stretch' | 'baseline';
export type GridJustifyItems = 'start' | 'center' | 'end' | 'stretch';
export type GridAlignContent =
  'start' | 'center' | 'end' | 'stretch' | 'between' | 'around' | 'evenly';
export type GridJustifyContent =
  'start' | 'center' | 'end' | 'stretch' | 'between' | 'around' | 'evenly';
export type GridAlignSelf = 'auto' | 'start' | 'center' | 'end' | 'stretch';
export type GridJustifySelf = 'auto' | 'start' | 'center' | 'end' | 'stretch';

export type GridProps<T extends ElementType = 'div'> = Omit<
  BoxProps<T>,
  'display' | 'cols' | 'rows' | 'gap' | 'gapX' | 'gapY' | 'align' | 'justify'
> & {
  /**
   * `grid-template-columns`.
   * - Number 1–12 → `repeat(n, minmax(0, 1fr))`
   * - `'none'` → `grid-template-columns: none`
   * - String → passed directly as CSS value
   */
  readonly cols?: GridCols;

  /**
   * `grid-template-rows`.
   * - Number 1–6 → `repeat(n, minmax(0, 1fr))`
   * - `'none'` → `grid-template-rows: none`
   * - String → passed directly as CSS value
   */
  readonly rows?: GridRows;

  /**
   * `grid-template-areas` — named area layout.
   * Pass a multi-line template string.
   * @example
   * areas={`"header header" "sidebar main" "footer footer"`}
   */
  readonly areas?: string;

  /**
   * Gap between all cells — maps to spacing scale.
   */
  readonly gap?: BoxSpacing;

  /**
   * Column gap — maps to spacing scale.
   */
  readonly gapX?: BoxSpacing;

  /**
   * Row gap — maps to spacing scale.
   */
  readonly gapY?: BoxSpacing;

  /**
   * `align-items` — cross-axis alignment of all cells.
   * @default 'stretch'
   */
  readonly align?: GridAlignItems;

  /**
   * `justify-items` — inline-axis alignment of all cells.
   * @default 'stretch'
   */
  readonly justify?: GridJustifyItems;

  /**
   * `align-content` — distribution of rows along the block axis.
   */
  readonly alignContent?: GridAlignContent;

  /**
   * `justify-content` — distribution of columns along the inline axis.
   */
  readonly justifyContent?: GridJustifyContent;

  /**
   * `grid-auto-flow` — controls auto-placement algorithm.
   * @default 'row'
   */
  readonly autoFlow?: GridAutoFlow;

  /**
   * `grid-auto-columns` — sizing of implicitly created columns.
   */
  readonly autoCols?: GridAutoTrack;

  /**
   * `grid-auto-rows` — sizing of implicitly created rows.
   */
  readonly autoRows?: GridAutoTrack;

  /**
   * When `true`, uses `inline-grid` instead of `grid`.
   * @default false
   */
  readonly isInline?: boolean;
};

export type GridItemProps<T extends ElementType = 'div'> = Omit<BoxProps<T>, 'display'> & {
  /**
   * Number of columns to span, `'full'` (all columns), or `'auto'`.
   */
  readonly colSpan?: GridSpan;

  /**
   * Number of rows to span, `'full'` (all rows), or `'auto'`.
   */
  readonly rowSpan?: GridSpan;

  /**
   * `grid-column-start` — explicit column start line (1-based).
   */
  readonly colStart?: GridLine;

  /**
   * `grid-column-end` — explicit column end line (1-based).
   */
  readonly colEnd?: GridLine;

  /**
   * `grid-row-start` — explicit row start line (1-based).
   */
  readonly rowStart?: GridLine;

  /**
   * `grid-row-end` — explicit row end line (1-based).
   */
  readonly rowEnd?: GridLine;

  /**
   * `grid-area` — places the item in a named template area.
   * Must match an area name defined in the parent `Grid`'s `areas` prop.
   */
  readonly area?: string;

  /**
   * `align-self` — overrides `align-items` for this cell only.
   */
  readonly alignSelf?: GridAlignSelf;

  /**
   * `justify-self` — overrides `justify-items` for this cell only.
   */
  readonly justifySelf?: GridJustifySelf;
};
```

---

## 5. Design Tokens & Recipe (`packages/core/theme/src/recipes/grid/grid.ts`)

```tsx
import { tv, type VariantProps } from 'tailwind-variants';

export const grid = tv({
  base: 'grid',

  variants: {
    // ── Columns (numeric shorthand) ────────────────────────────
    cols: {
      1: 'grid-cols-1',
      2: 'grid-cols-2',
      3: 'grid-cols-3',
      4: 'grid-cols-4',
      5: 'grid-cols-5',
      6: 'grid-cols-6',
      7: 'grid-cols-7',
      8: 'grid-cols-8',
      9: 'grid-cols-9',
      10: 'grid-cols-10',
      11: 'grid-cols-11',
      12: 'grid-cols-12',
      none: 'grid-cols-none',
    },

    // ── Rows (numeric shorthand) ───────────────────────────────
    rows: {
      1: 'grid-rows-1',
      2: 'grid-rows-2',
      3: 'grid-rows-3',
      4: 'grid-rows-4',
      5: 'grid-rows-5',
      6: 'grid-rows-6',
      none: 'grid-rows-none',
    },

    // ── Align items ────────────────────────────────────────────
    align: {
      start: 'items-start',
      center: 'items-center',
      end: 'items-end',
      stretch: 'items-stretch',
      baseline: 'items-baseline',
    },

    // ── Justify items ──────────────────────────────────────────
    justify: {
      start: 'justify-items-start',
      center: 'justify-items-center',
      end: 'justify-items-end',
      stretch: 'justify-items-stretch',
    },

    // ── Align content ──────────────────────────────────────────
    alignContent: {
      start: 'content-start',
      center: 'content-center',
      end: 'content-end',
      stretch: 'content-stretch',
      between: 'content-between',
      around: 'content-around',
      evenly: 'content-evenly',
    },

    // ── Justify content ────────────────────────────────────────
    justifyContent: {
      start: 'justify-start',
      center: 'justify-center',
      end: 'justify-end',
      stretch: 'justify-stretch',
      between: 'justify-between',
      around: 'justify-around',
      evenly: 'justify-evenly',
    },

    // ── Auto flow ──────────────────────────────────────────────
    autoFlow: {
      row: 'grid-flow-row',
      column: 'grid-flow-col',
      dense: 'grid-flow-dense',
      'row-dense': 'grid-flow-row-dense',
      'column-dense': 'grid-flow-col-dense',
    },

    // ── Auto cols ──────────────────────────────────────────────
    autoCols: {
      auto: 'auto-cols-auto',
      min: 'auto-cols-min',
      max: 'auto-cols-max',
      fr: 'auto-cols-fr',
    },

    // ── Auto rows ──────────────────────────────────────────────
    autoRows: {
      auto: 'auto-rows-auto',
      min: 'auto-rows-min',
      max: 'auto-rows-max',
      fr: 'auto-rows-fr',
    },

    // ── Inline ─────────────────────────────────────────────────
    isInline: {
      true: 'inline-grid',
    },
  },

  defaultVariants: {
    align: 'stretch',
    justify: 'stretch',
    autoFlow: 'row',
    isInline: false,
  },
});

// ── GridItem recipe ────────────────────────────────────────────

export const gridItem = tv({
  base: '',

  variants: {
    colSpan: {
      1: 'col-span-1',
      2: 'col-span-2',
      3: 'col-span-3',
      4: 'col-span-4',
      5: 'col-span-5',
      6: 'col-span-6',
      7: 'col-span-7',
      8: 'col-span-8',
      9: 'col-span-9',
      10: 'col-span-10',
      11: 'col-span-11',
      12: 'col-span-12',
      full: 'col-span-full',
      auto: 'col-auto',
    },
    rowSpan: {
      1: 'row-span-1',
      2: 'row-span-2',
      3: 'row-span-3',
      4: 'row-span-4',
      5: 'row-span-5',
      6: 'row-span-6',
      full: 'row-span-full',
      auto: 'row-auto',
    },
    colStart: {
      1: 'col-start-1',
      2: 'col-start-2',
      3: 'col-start-3',
      4: 'col-start-4',
      5: 'col-start-5',
      6: 'col-start-6',
      7: 'col-start-7',
      8: 'col-start-8',
      9: 'col-start-9',
      10: 'col-start-10',
      11: 'col-start-11',
      12: 'col-start-12',
      13: 'col-start-13',
      auto: 'col-start-auto',
    },
    colEnd: {
      1: 'col-end-1',
      2: 'col-end-2',
      3: 'col-end-3',
      4: 'col-end-4',
      5: 'col-end-5',
      6: 'col-end-6',
      7: 'col-end-7',
      8: 'col-end-8',
      9: 'col-end-9',
      10: 'col-end-10',
      11: 'col-end-11',
      12: 'col-end-12',
      13: 'col-end-13',
      auto: 'col-end-auto',
    },
    rowStart: {
      1: 'row-start-1',
      2: 'row-start-2',
      3: 'row-start-3',
      4: 'row-start-4',
      5: 'row-start-5',
      6: 'row-start-6',
      7: 'row-start-7',
      auto: 'row-start-auto',
    },
    rowEnd: {
      1: 'row-end-1',
      2: 'row-end-2',
      3: 'row-end-3',
      4: 'row-end-4',
      5: 'row-end-5',
      6: 'row-end-6',
      7: 'row-end-7',
      auto: 'row-end-auto',
    },
    alignSelf: {
      auto: 'self-auto',
      start: 'self-start',
      center: 'self-center',
      end: 'self-end',
      stretch: 'self-stretch',
    },
    justifySelf: {
      auto: 'justify-self-auto',
      start: 'justify-self-start',
      center: 'justify-self-center',
      end: 'justify-self-end',
      stretch: 'justify-self-stretch',
    },
  },
});

export type GridVariants = VariantProps<typeof grid>;
export type GridItemVariants = VariantProps<typeof gridItem>;
export type GridReturnType = ReturnType<typeof grid>;
export type GridItemReturnType = ReturnType<typeof gridItem>;
```

> **Note on arbitrary `cols` / `rows` / `areas`:** When `cols` or `rows` is a string (not a number), or when `areas` is provided, the value is applied as an inline `style` prop (`gridTemplateColumns`, `gridTemplateRows`, `gridTemplateAreas`) rather than a Tailwind class. This avoids the need for arbitrary value syntax and works with any valid CSS value including `repeat(auto-fill, minmax(240px, 1fr))`.

---

## 6. Component Implementation

### Grid + GridItem (`grid.tsx`)

```tsx
'use client';

import type { GridProps, GridItemProps } from './grid.types';
import type { CSSProperties, ElementType, JSX } from 'react';

import { forwardRef } from 'react';
import { grid as gridRecipe, gridItem as gridItemRecipe } from '@ideasui/theme/recipes';
import { Box } from '@ideasui/box';
import { cn } from '@ideasui/utils';

/** Resolves cols/rows to a Tailwind class (numeric) or inline style (string). */
function resolveTemplate(
  value: number | string | undefined,
  type: 'cols' | 'rows',
): { className?: string; style?: string } {
  if (value === undefined) return {};
  if (value === 'none') return { className: type === 'cols' ? 'grid-cols-none' : 'grid-rows-none' };
  if (typeof value === 'number') return { className: undefined }; // handled by recipe
  // Arbitrary string — use inline style
  return {
    style: type === 'cols' ? value : value,
  };
}

export const Grid = forwardRef(
  <T extends ElementType = 'div'>(
    {
      cols,
      rows,
      areas,
      gap,
      gapX,
      gapY,
      align = 'stretch',
      justify = 'stretch',
      alignContent,
      justifyContent,
      autoFlow = 'row',
      autoCols,
      autoRows,
      isInline = false,
      className,
      style,
      children,
      ...properties
    }: GridProps<T>,
    reference: React.Ref<Element>,
  ): JSX.Element => {
    // Numeric cols/rows → recipe class; string → inline style
    const numericCols = typeof cols === 'number' ? cols : undefined;
    const numericRows = typeof rows === 'number' ? rows : undefined;
    const stringCols = typeof cols === 'string' && cols !== 'none' ? cols : undefined;
    const stringRows = typeof rows === 'string' && rows !== 'none' ? rows : undefined;

    const recipeClass = gridRecipe({
      cols: numericCols as any,
      rows: numericRows as any,
      align,
      justify,
      alignContent,
      justifyContent,
      autoFlow,
      autoCols,
      autoRows,
      isInline,
    });

    const inlineStyle: CSSProperties = {
      ...(stringCols ? { gridTemplateColumns: stringCols } : {}),
      ...(stringRows ? { gridTemplateRows: stringRows } : {}),
      ...(areas ? { gridTemplateAreas: areas } : {}),
      ...style,
    };

    return (
      <Box
        ref={reference}
        display={isInline ? 'inline-grid' : 'grid'}
        gap={gap}
        gapX={gapX}
        gapY={gapY}
        className={cn(recipeClass, className)}
        data-slot="grid"
        style={Object.keys(inlineStyle).length > 0 ? inlineStyle : style}
        {...(properties as object)}
      >
        {children}
      </Box>
    );
  },
) as <T extends ElementType = 'div'>(props: GridProps<T>) => JSX.Element;

(Grid as { displayName?: string }).displayName = 'IdeasUI.Grid';

// ── GridItem ─────────────────────────────────────────────────────

export const GridItem = forwardRef(
  <T extends ElementType = 'div'>(
    {
      colSpan,
      rowSpan,
      colStart,
      colEnd,
      rowStart,
      rowEnd,
      area,
      alignSelf,
      justifySelf,
      className,
      style,
      children,
      ...properties
    }: GridItemProps<T>,
    reference: React.Ref<Element>,
  ): JSX.Element => {
    const recipeClass = gridItemRecipe({
      colSpan: colSpan as any,
      rowSpan: rowSpan as any,
      colStart: colStart as any,
      colEnd: colEnd as any,
      rowStart: rowStart as any,
      rowEnd: rowEnd as any,
      alignSelf,
      justifySelf,
    });

    const inlineStyle: CSSProperties = {
      ...(area ? { gridArea: area } : {}),
      ...style,
    };

    return (
      <Box
        ref={reference}
        className={cn(recipeClass, className)}
        data-slot="grid-item"
        style={Object.keys(inlineStyle).length > 0 ? inlineStyle : style}
        {...(properties as object)}
      >
        {children}
      </Box>
    );
  },
) as <T extends ElementType = 'div'>(props: GridItemProps<T>) => JSX.Element;

(GridItem as { displayName?: string }).displayName = 'IdeasUI.GridItem';
```

### Barrel Export (`index.ts`)

```tsx
export { Grid, GridItem } from './grid';

export type {
  GridProps,
  GridItemProps,
  GridCols,
  GridRows,
  GridSpan,
  GridLine,
  GridAutoFlow,
  GridAutoTrack,
  GridAlignItems,
  GridJustifyItems,
  GridAlignContent,
  GridJustifyContent,
  GridAlignSelf,
  GridJustifySelf,
} from './grid.types';
```

---

## 7. Standalone BEM CSS Specification (`packages/core/theme/src/recipes/grid/grid.css`)

```css
/* ─── Grid root ───────────────────────────────────────────────── */
.ideasui-grid {
  display: grid;
}

.ideasui-grid--inline {
  display: inline-grid;
}

/* ─── Numeric column templates ────────────────────────────────── */
.ideasui-grid--cols-1 {
  grid-template-columns: repeat(1, minmax(0, 1fr));
}
.ideasui-grid--cols-2 {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.ideasui-grid--cols-3 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.ideasui-grid--cols-4 {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}
.ideasui-grid--cols-5 {
  grid-template-columns: repeat(5, minmax(0, 1fr));
}
.ideasui-grid--cols-6 {
  grid-template-columns: repeat(6, minmax(0, 1fr));
}
.ideasui-grid--cols-7 {
  grid-template-columns: repeat(7, minmax(0, 1fr));
}
.ideasui-grid--cols-8 {
  grid-template-columns: repeat(8, minmax(0, 1fr));
}
.ideasui-grid--cols-9 {
  grid-template-columns: repeat(9, minmax(0, 1fr));
}
.ideasui-grid--cols-10 {
  grid-template-columns: repeat(10, minmax(0, 1fr));
}
.ideasui-grid--cols-11 {
  grid-template-columns: repeat(11, minmax(0, 1fr));
}
.ideasui-grid--cols-12 {
  grid-template-columns: repeat(12, minmax(0, 1fr));
}
.ideasui-grid--cols-none {
  grid-template-columns: none;
}

/* ─── Numeric row templates ───────────────────────────────────── */
.ideasui-grid--rows-1 {
  grid-template-rows: repeat(1, minmax(0, 1fr));
}
.ideasui-grid--rows-2 {
  grid-template-rows: repeat(2, minmax(0, 1fr));
}
.ideasui-grid--rows-3 {
  grid-template-rows: repeat(3, minmax(0, 1fr));
}
.ideasui-grid--rows-4 {
  grid-template-rows: repeat(4, minmax(0, 1fr));
}
.ideasui-grid--rows-5 {
  grid-template-rows: repeat(5, minmax(0, 1fr));
}
.ideasui-grid--rows-6 {
  grid-template-rows: repeat(6, minmax(0, 1fr));
}
.ideasui-grid--rows-none {
  grid-template-rows: none;
}

/* ─── Align items ─────────────────────────────────────────────── */
.ideasui-grid--align-start {
  align-items: start;
}
.ideasui-grid--align-center {
  align-items: center;
}
.ideasui-grid--align-end {
  align-items: end;
}
.ideasui-grid--align-stretch {
  align-items: stretch;
}
.ideasui-grid--align-baseline {
  align-items: baseline;
}

/* ─── Justify items ───────────────────────────────────────────── */
.ideasui-grid--justify-start {
  justify-items: start;
}
.ideasui-grid--justify-center {
  justify-items: center;
}
.ideasui-grid--justify-end {
  justify-items: end;
}
.ideasui-grid--justify-stretch {
  justify-items: stretch;
}

/* ─── Align content ───────────────────────────────────────────── */
.ideasui-grid--align-content-start {
  align-content: start;
}
.ideasui-grid--align-content-center {
  align-content: center;
}
.ideasui-grid--align-content-end {
  align-content: end;
}
.ideasui-grid--align-content-stretch {
  align-content: stretch;
}
.ideasui-grid--align-content-between {
  align-content: space-between;
}
.ideasui-grid--align-content-around {
  align-content: space-around;
}
.ideasui-grid--align-content-evenly {
  align-content: space-evenly;
}

/* ─── Justify content ─────────────────────────────────────────── */
.ideasui-grid--justify-content-start {
  justify-content: start;
}
.ideasui-grid--justify-content-center {
  justify-content: center;
}
.ideasui-grid--justify-content-end {
  justify-content: end;
}
.ideasui-grid--justify-content-stretch {
  justify-content: stretch;
}
.ideasui-grid--justify-content-between {
  justify-content: space-between;
}
.ideasui-grid--justify-content-around {
  justify-content: space-around;
}
.ideasui-grid--justify-content-evenly {
  justify-content: space-evenly;
}

/* ─── Auto flow ───────────────────────────────────────────────── */
.ideasui-grid--flow-row {
  grid-auto-flow: row;
}
.ideasui-grid--flow-col {
  grid-auto-flow: column;
}
.ideasui-grid--flow-dense {
  grid-auto-flow: dense;
}
.ideasui-grid--flow-row-dense {
  grid-auto-flow: row dense;
}
.ideasui-grid--flow-col-dense {
  grid-auto-flow: column dense;
}

/* ─── Auto track sizing ───────────────────────────────────────── */
.ideasui-grid--auto-cols-auto {
  grid-auto-columns: auto;
}
.ideasui-grid--auto-cols-min {
  grid-auto-columns: min-content;
}
.ideasui-grid--auto-cols-max {
  grid-auto-columns: max-content;
}
.ideasui-grid--auto-cols-fr {
  grid-auto-columns: minmax(0, 1fr);
}

.ideasui-grid--auto-rows-auto {
  grid-auto-rows: auto;
}
.ideasui-grid--auto-rows-min {
  grid-auto-rows: min-content;
}
.ideasui-grid--auto-rows-max {
  grid-auto-rows: max-content;
}
.ideasui-grid--auto-rows-fr {
  grid-auto-rows: minmax(0, 1fr);
}

/* ─── GridItem — col span ─────────────────────────────────────── */
.ideasui-grid-item--col-span-1 {
  grid-column: span 1 / span 1;
}
.ideasui-grid-item--col-span-2 {
  grid-column: span 2 / span 2;
}
.ideasui-grid-item--col-span-3 {
  grid-column: span 3 / span 3;
}
.ideasui-grid-item--col-span-4 {
  grid-column: span 4 / span 4;
}
.ideasui-grid-item--col-span-5 {
  grid-column: span 5 / span 5;
}
.ideasui-grid-item--col-span-6 {
  grid-column: span 6 / span 6;
}
.ideasui-grid-item--col-span-7 {
  grid-column: span 7 / span 7;
}
.ideasui-grid-item--col-span-8 {
  grid-column: span 8 / span 8;
}
.ideasui-grid-item--col-span-9 {
  grid-column: span 9 / span 9;
}
.ideasui-grid-item--col-span-10 {
  grid-column: span 10 / span 10;
}
.ideasui-grid-item--col-span-11 {
  grid-column: span 11 / span 11;
}
.ideasui-grid-item--col-span-12 {
  grid-column: span 12 / span 12;
}
.ideasui-grid-item--col-span-full {
  grid-column: 1 / -1;
}

/* ─── GridItem — row span ─────────────────────────────────────── */
.ideasui-grid-item--row-span-1 {
  grid-row: span 1 / span 1;
}
.ideasui-grid-item--row-span-2 {
  grid-row: span 2 / span 2;
}
.ideasui-grid-item--row-span-3 {
  grid-row: span 3 / span 3;
}
.ideasui-grid-item--row-span-4 {
  grid-row: span 4 / span 4;
}
.ideasui-grid-item--row-span-5 {
  grid-row: span 5 / span 5;
}
.ideasui-grid-item--row-span-6 {
  grid-row: span 6 / span 6;
}
.ideasui-grid-item--row-span-full {
  grid-row: 1 / -1;
}

/* ─── GridItem — self alignment ───────────────────────────────── */
.ideasui-grid-item--align-self-auto {
  align-self: auto;
}
.ideasui-grid-item--align-self-start {
  align-self: start;
}
.ideasui-grid-item--align-self-center {
  align-self: center;
}
.ideasui-grid-item--align-self-end {
  align-self: end;
}
.ideasui-grid-item--align-self-stretch {
  align-self: stretch;
}

.ideasui-grid-item--justify-self-auto {
  justify-self: auto;
}
.ideasui-grid-item--justify-self-start {
  justify-self: start;
}
.ideasui-grid-item--justify-self-center {
  justify-self: center;
}
.ideasui-grid-item--justify-self-end {
  justify-self: end;
}
.ideasui-grid-item--justify-self-stretch {
  justify-self: stretch;
}
```

---

## 8. All Variants Reference

### `cols` Resolution

| `cols` value                              | CSS output                           | Method                    |
| ----------------------------------------- | ------------------------------------ | ------------------------- |
| `1` – `12` (number)                       | `repeat(n, minmax(0, 1fr))`          | Tailwind class via recipe |
| `'none'`                                  | `grid-template-columns: none`        | Tailwind class via recipe |
| `'1fr 2fr 1fr'`                           | `grid-template-columns: 1fr 2fr 1fr` | Inline `style`            |
| `'200px 1fr'`                             | `grid-template-columns: 200px 1fr`   | Inline `style`            |
| `'repeat(auto-fill, minmax(240px, 1fr))'` | as written                           | Inline `style`            |

### `rows` Resolution

| `rows` value       | CSS output                          | Method                    |
| ------------------ | ----------------------------------- | ------------------------- |
| `1` – `6` (number) | `repeat(n, minmax(0, 1fr))`         | Tailwind class via recipe |
| `'none'`           | `grid-template-rows: none`          | Tailwind class via recipe |
| `'auto 1fr auto'`  | `grid-template-rows: auto 1fr auto` | Inline `style`            |

### `areas` Resolution

Always applied as inline `style.gridTemplateAreas`. Multi-line template strings must use backticks:

```tsx
areas={`"header header" "sidebar main" "footer footer"`}
```

### `colSpan` / `rowSpan`

| Value      | CSS                                 |
| ---------- | ----------------------------------- |
| `1` – `12` | `grid-column: span n / span n`      |
| `'full'`   | `grid-column: 1 / -1` (all columns) |
| `'auto'`   | `grid-column: auto`                 |

### `autoFlow`

| Value           | CSS                            | Use case                              |
| --------------- | ------------------------------ | ------------------------------------- |
| `row` (default) | `grid-auto-flow: row`          | Standard left-to-right, top-to-bottom |
| `column`        | `grid-auto-flow: column`       | Fill columns first                    |
| `dense`         | `grid-auto-flow: dense`        | Fill gaps with smaller items          |
| `row-dense`     | `grid-auto-flow: row dense`    | Row-first + gap filling               |
| `column-dense`  | `grid-auto-flow: column dense` | Column-first + gap filling            |

### Alignment

| Prop                     | CSS property      | Applies to                |
| ------------------------ | ----------------- | ------------------------- |
| `align`                  | `align-items`     | All cells (cross-axis)    |
| `justify`                | `justify-items`   | All cells (inline-axis)   |
| `alignContent`           | `align-content`   | Grid tracks (block-axis)  |
| `justifyContent`         | `justify-content` | Grid tracks (inline-axis) |
| `alignSelf` (GridItem)   | `align-self`      | Single cell override      |
| `justifySelf` (GridItem) | `justify-self`    | Single cell override      |

---

## 9. Behavior Rules

| Behavior               | Rule                                                                                                                                      |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Default element        | `<div>` — changed via `as` prop on both `Grid` and `GridItem`                                                                             |
| `cols` number          | Resolved to `grid-cols-{n}` Tailwind class via recipe                                                                                     |
| `cols` string          | Applied as `style.gridTemplateColumns` — bypasses Tailwind purging concern                                                                |
| `rows` number          | Resolved to `grid-rows-{n}` Tailwind class via recipe                                                                                     |
| `rows` string          | Applied as `style.gridTemplateRows`                                                                                                       |
| `areas`                | Always applied as `style.gridTemplateAreas`                                                                                               |
| `GridItem area`        | Applied as `style.gridArea` — must match a name in parent `Grid`'s `areas`                                                                |
| `colSpan="full"`       | `grid-column: 1 / -1` — spans all columns regardless of count                                                                             |
| `rowSpan="full"`       | `grid-row: 1 / -1` — spans all rows regardless of count                                                                                   |
| `autoFlow="dense"`     | Fills visual gaps with smaller items — may reorder DOM visual order. Avoid for interactive content (focus order concern)                  |
| `isInline=true`        | Switches to `inline-grid`                                                                                                                 |
| `gap` vs `gapX`/`gapY` | `gap` sets both axes; `gapX` and `gapY` set independently. If all three are set, `gapX`/`gapY` take precedence per CSS specificity        |
| `GridItem` is optional | Plain `<div>` children work inside `Grid`. Use `GridItem` only when you need spanning, placement, or per-cell alignment                   |
| `Box` prop passthrough | All `Box` props (`p`, `surface`, `radius`, `shadow`, `w`, `h`, `overflow`, `position`, `border`, etc.) work on both `Grid` and `GridItem` |
| `className`            | Merged last — consumer Tailwind utilities override recipe classes                                                                         |
| `data-slot`            | `grid` on `Grid` root, `grid-item` on `GridItem` root                                                                                     |
| `displayName`          | `IdeasUI.Grid`, `IdeasUI.GridItem`                                                                                                        |

---

## 10. Grid vs Stack vs Box — Decision Guide

| Concern                    | `Grid` + `GridItem`              | `Stack` / `HStack` / `VStack` | `Box display="grid"`          |
| -------------------------- | -------------------------------- | ----------------------------- | ----------------------------- |
| **Two-dimensional layout** | Yes — primary use case           | No                            | Yes — but no typed props      |
| **One-dimensional layout** | Possible but verbose             | Yes — preferred               | Possible                      |
| **Equal columns**          | `cols={3}`                       | No                            | `cols={3}` (same)             |
| **Asymmetric columns**     | `cols="1fr 2fr"`                 | No                            | Arbitrary string only         |
| **Named template areas**   | `areas` + `GridItem area`        | No                            | Inline style only             |
| **Cell spanning**          | `GridItem colSpan` / `rowSpan`   | No                            | Manual class                  |
| **Explicit placement**     | `GridItem colStart` / `rowStart` | No                            | Manual class                  |
| **Auto-fill responsive**   | `cols="repeat(auto-fill, ...)"`  | No                            | Inline style only             |
| **Dense packing**          | `autoFlow="dense"`               | No                            | Manual class                  |
| **Divider between items**  | No                               | Yes — `divider` prop          | No                            |
| **When to use**            | Any 2D layout                    | Any 1D flex layout            | Simple grids without spanning |

> **Rule:** Use `Grid` for any two-dimensional layout. Use `Stack` for one-dimensional flex layouts. Use `Box display="grid"` only for trivial equal-column grids where `GridItem` spanning is not needed.

---

## 11. Accessibility Requirements (WCAG 2.1 AA)

- **No ARIA role by default**: `Grid` renders a `<div>` with no implicit role. When used as a landmark, pass the correct `as` prop: `as="main"`, `as="section"`, `as="ul"`, etc.
- **`as="ul"` + `GridItem as="li"`**: When rendering a grid of cards or items as a list, use `as="ul"` on `Grid` and `as="li"` on each `GridItem`. This gives screen readers the correct list semantics and item count.
- **Visual vs DOM order**: CSS Grid allows visual reordering via `colStart`/`rowStart` without changing DOM order. Never use visual reordering for interactive content — keyboard focus follows DOM order, not visual order (WCAG 1.3.2, 2.4.3).
- **`autoFlow="dense"`**: Dense packing fills visual gaps but may create a mismatch between visual and DOM order. Avoid for interactive content (links, buttons, form fields).
- **`areas` layout**: Named template areas do not affect DOM order. Ensure the DOM order matches a logical reading/focus sequence even when the visual layout differs.
- **`GridItem area="sidebar"`**: The `grid-area` CSS property is purely visual — it does not change the element's role or position in the accessibility tree.
- **Responsive grids**: `cols="repeat(auto-fill, minmax(240px, 1fr))"` creates a responsive grid without media queries. Ensure the content remains readable and navigable at all viewport sizes.
- **`prefers-reduced-motion`**: `Grid` has no transitions. Any animations on `GridItem` children should respect the global reduced-motion rule.
- **A11y Tests (`vitest-axe`)**:

```tsx
import { render } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Grid, GridItem } from '../src';

it('basic grid has zero a11y violations', async () => {
  const { container } = render(
    <Grid cols={3} gap="4">
      <div>A</div>
      <div>B</div>
      <div>C</div>
    </Grid>,
  );
  expect(await axe(container)).toHaveNoViolations();
});

it('grid with GridItem spanning has zero a11y violations', async () => {
  const { container } = render(
    <Grid cols={3} gap="4">
      <GridItem colSpan={2}>Wide</GridItem>
      <div>Narrow</div>
    </Grid>,
  );
  expect(await axe(container)).toHaveNoViolations();
});

it('grid as ul with li items has zero a11y violations', async () => {
  const { container } = render(
    <Grid as="ul" cols={3} gap="4" className="m-0 list-none p-0">
      <GridItem as="li">Item 1</GridItem>
      <GridItem as="li">Item 2</GridItem>
      <GridItem as="li">Item 3</GridItem>
    </Grid>,
  );
  expect(await axe(container)).toHaveNoViolations();
});

it('named area grid has zero a11y violations', async () => {
  const { container } = render(
    <Grid
      cols="200px 1fr"
      rows="auto 1fr"
      areas={`"sidebar header" "sidebar main"`}
      style={{ height: 400 }}
    >
      <GridItem area="sidebar">
        <nav aria-label="Sidebar">Nav</nav>
      </GridItem>
      <GridItem area="header">
        <header>Header</header>
      </GridItem>
      <GridItem area="main">
        <main>Main</main>
      </GridItem>
    </Grid>,
  );
  expect(await axe(container)).toHaveNoViolations();
});

it('auto-fill responsive grid has zero a11y violations', async () => {
  const { container } = render(
    <Grid cols="repeat(auto-fill, minmax(200px, 1fr))" gap="4">
      {[1, 2, 3].map((i) => (
        <div key={i}>Card {i}</div>
      ))}
    </Grid>,
  );
  expect(await axe(container)).toHaveNoViolations();
});
```

---

## 12. Storybook Stories (`grid.stories.tsx`)

```tsx
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@ideasui/box';
import { Grid, GridItem } from '../src';

const meta: Meta<typeof Grid> = {
  title: 'Primitives/Grid',
  component: Grid,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Grid>;

const Cell = ({ children, span }: { children: React.ReactNode; span?: boolean }) => (
  <Box
    surface={span ? 'overlay' : 'raised'}
    shadow="sm"
    radius="md"
    p="4"
    display="flex"
    align="center"
    justify="center"
    className="text-content-primary min-h-16 text-sm font-medium"
  >
    {children}
  </Box>
);

// ── Equal Columns ────────────────────────────────────────────────
export const EqualColumns: Story = {
  render: () => (
    <Box display="flex" direction="column" gap="8">
      {([2, 3, 4, 6] as const).map((n) => (
        <Box key={n}>
          <p className="text-content-secondary mb-2 text-xs">cols={n}</p>
          <Grid cols={n} gap="4">
            {Array.from({ length: n }, (_, i) => (
              <Cell key={i}>{i + 1}</Cell>
            ))}
          </Grid>
        </Box>
      ))}
    </Box>
  ),
};

// ── Asymmetric Columns ───────────────────────────────────────────
export const AsymmetricColumns: Story = {
  render: () => (
    <Box display="flex" direction="column" gap="8">
      <Box>
        <p className="text-content-secondary mb-2 text-xs">cols="1fr 2fr"</p>
        <Grid cols="1fr 2fr" gap="4">
          <Cell>1fr</Cell>
          <Cell>2fr</Cell>
        </Grid>
      </Box>
      <Box>
        <p className="text-content-secondary mb-2 text-xs">cols="1fr 2fr 1fr"</p>
        <Grid cols="1fr 2fr 1fr" gap="4">
          <Cell>1fr</Cell>
          <Cell>2fr</Cell>
          <Cell>1fr</Cell>
        </Grid>
      </Box>
      <Box>
        <p className="text-content-secondary mb-2 text-xs">cols="200px 1fr"</p>
        <Grid cols="200px 1fr" gap="4">
          <Cell>200px</Cell>
          <Cell>1fr</Cell>
        </Grid>
      </Box>
    </Box>
  ),
};

// ── Spanning ─────────────────────────────────────────────────────
export const Spanning: Story = {
  render: () => (
    <Box display="flex" direction="column" gap="8">
      <Box>
        <p className="text-content-secondary mb-2 text-xs">colSpan={2} in a 3-col grid</p>
        <Grid cols={3} gap="4">
          <GridItem colSpan={2}>
            <Cell span>Spans 2</Cell>
          </GridItem>
          <Cell>1</Cell>
          <Cell>2</Cell>
          <Cell>3</Cell>
          <Cell>4</Cell>
        </Grid>
      </Box>
      <Box>
        <p className="text-content-secondary mb-2 text-xs">colSpan="full"</p>
        <Grid cols={3} gap="4">
          <Cell>1</Cell>
          <Cell>2</Cell>
          <Cell>3</Cell>
          <GridItem colSpan="full">
            <Cell span>Full width</Cell>
          </GridItem>
        </Grid>
      </Box>
      <Box>
        <p className="text-content-secondary mb-2 text-xs">rowSpan={2} + colSpan</p>
        <Grid cols={3} rows={2} gap="4">
          <GridItem rowSpan={2}>
            <Cell span>Row span 2</Cell>
          </GridItem>
          <Cell>A</Cell>
          <Cell>B</Cell>
          <Cell>C</Cell>
          <Cell>D</Cell>
        </Grid>
      </Box>
    </Box>
  ),
};

// ── Auto-Fill Responsive ─────────────────────────────────────────
export const AutoFillResponsive: Story = {
  render: () => (
    <Box display="flex" direction="column" gap="8">
      <Box>
        <p className="text-content-secondary mb-2 text-xs">
          cols="repeat(auto-fill, minmax(160px, 1fr))" — resize window to see reflow
        </p>
        <Grid cols="repeat(auto-fill, minmax(160px, 1fr))" gap="4">
          {Array.from({ length: 8 }, (_, i) => (
            <Cell key={i}>Card {i + 1}</Cell>
          ))}
        </Grid>
      </Box>
      <Box>
        <p className="text-content-secondary mb-2 text-xs">
          cols="repeat(auto-fit, minmax(160px, 1fr))"
        </p>
        <Grid cols="repeat(auto-fit, minmax(160px, 1fr))" gap="4">
          {Array.from({ length: 3 }, (_, i) => (
            <Cell key={i}>Card {i + 1}</Cell>
          ))}
        </Grid>
      </Box>
    </Box>
  ),
};

// ── Named Template Areas ─────────────────────────────────────────
export const NamedAreas: Story = {
  render: () => (
    <Grid
      cols="180px 1fr"
      rows="56px 1fr 48px"
      areas={`"sidebar header" "sidebar main" "sidebar footer"`}
      gap="0"
      style={{ height: 400 }}
      border
      borderColor="default"
      radius="xl"
      overflow="hidden"
    >
      <GridItem area="sidebar" surface="muted" p="4">
        <p className="text-content-secondary text-xs font-semibold tracking-wide uppercase">
          Sidebar
        </p>
      </GridItem>
      <GridItem area="header" surface="raised" shadow="sm" px="6" display="flex" align="center">
        <p className="text-content-primary text-sm font-semibold">Header</p>
      </GridItem>
      <GridItem area="main" p="6">
        <p className="text-content-secondary text-sm">Main content area</p>
      </GridItem>
      <GridItem area="footer" surface="muted" px="6" display="flex" align="center">
        <p className="text-content-tertiary text-xs">Footer</p>
      </GridItem>
    </Grid>
  ),
};

// ── Explicit Placement ───────────────────────────────────────────
export const ExplicitPlacement: Story = {
  render: () => (
    <Grid cols={4} rows={3} gap="4" style={{ height: 280 }}>
      <GridItem colStart={1} colEnd={3} rowStart={1} rowEnd={2}>
        <Cell span>col 1–2, row 1</Cell>
      </GridItem>
      <GridItem colStart={3} colEnd={5} rowStart={1} rowEnd={3}>
        <Cell span>col 3–4, row 1–2</Cell>
      </GridItem>
      <GridItem colStart={1} colEnd={2} rowStart={2} rowEnd={4}>
        <Cell span>col 1, row 2–3</Cell>
      </GridItem>
      <GridItem colStart={2} colEnd={3} rowStart={2} rowEnd={3}>
        <Cell>col 2, row 2</Cell>
      </GridItem>
      <GridItem colStart={2} colEnd={4} rowStart={3} rowEnd={4}>
        <Cell span>col 2–3, row 3</Cell>
      </GridItem>
      <GridItem colStart={4} colEnd={5} rowStart={3} rowEnd={4}>
        <Cell>col 4, row 3</Cell>
      </GridItem>
    </Grid>
  ),
};

// ── Auto Flow Dense ──────────────────────────────────────────────
export const AutoFlowDense: Story = {
  render: () => (
    <Box display="flex" direction="column" gap="8">
      <Box>
        <p className="text-content-secondary mb-2 text-xs">
          autoFlow="row" (default) — gap visible
        </p>
        <Grid cols={3} gap="4" autoFlow="row">
          <GridItem colSpan={2}>
            <Cell span>Span 2</Cell>
          </GridItem>
          <Cell>1</Cell>
          <Cell>2</Cell>
          <Cell>3</Cell>
          <Cell>4</Cell>
        </Grid>
      </Box>
      <Box>
        <p className="text-content-secondary mb-2 text-xs">autoFlow="dense" — gap filled</p>
        <Grid cols={3} gap="4" autoFlow="dense">
          <GridItem colSpan={2}>
            <Cell span>Span 2</Cell>
          </GridItem>
          <Cell>1</Cell>
          <Cell>2</Cell>
          <Cell>3</Cell>
          <Cell>4</Cell>
        </Grid>
      </Box>
    </Box>
  ),
};

// ── Alignment ────────────────────────────────────────────────────
export const Alignment: Story = {
  render: () => (
    <Box display="flex" direction="column" gap="8">
      {(['start', 'center', 'end', 'stretch'] as const).map((align) => (
        <Box key={align}>
          <p className="text-content-secondary mb-2 text-xs">align="{align}"</p>
          <Grid
            cols={3}
            gap="4"
            align={align}
            surface="muted"
            p="3"
            radius="md"
            style={{ height: 80 }}
          >
            <Cell>A</Cell>
            <Cell>B</Cell>
            <Cell>C</Cell>
          </Grid>
        </Box>
      ))}
    </Box>
  ),
};

// ── Card Grid ────────────────────────────────────────────────────
export const CardGrid: Story = {
  render: () => (
    <Grid cols="repeat(auto-fill, minmax(200px, 1fr))" gap="6" p="6" surface="muted" radius="2xl">
      {Array.from({ length: 6 }, (_, i) => (
        <Box key={i} surface="raised" radius="xl" shadow="md" overflow="hidden">
          <Box h="32" surface="subtle" display="flex" align="center" justify="center">
            <span className="text-2xl">{'🎨🚀⚡🎯🔮🌊'.split('')[i]}</span>
          </Box>
          <Box p="4" display="flex" direction="column" gap="1">
            <p className="text-content-primary text-sm font-semibold">Feature {i + 1}</p>
            <p className="text-content-secondary text-xs">Description text goes here.</p>
          </Box>
        </Box>
      ))}
    </Grid>
  ),
};

// ── Masonry-Style (dense) ────────────────────────────────────────
export const MasonryStyle: Story = {
  render: () => {
    const heights = [80, 140, 100, 160, 80, 120, 100, 80, 140];
    return (
      <Grid cols={3} gap="4" autoFlow="dense">
        {heights.map((h, i) => (
          <GridItem key={i} rowSpan={h > 120 ? 2 : 1}>
            <Box
              surface="raised"
              shadow="sm"
              radius="lg"
              p="4"
              display="flex"
              align="center"
              justify="center"
              style={{ height: h }}
            >
              <span className="text-content-secondary text-xs">{h}px</span>
            </Box>
          </GridItem>
        ))}
      </Grid>
    );
  },
};

// ── Semantic List Grid ───────────────────────────────────────────
export const SemanticListGrid: Story = {
  render: () => (
    <Grid as="ul" cols={3} gap="4" className="m-0 list-none p-0">
      {['React', 'TypeScript', 'Tailwind', 'Vitest', 'Storybook', 'OKLCH'].map((tech) => (
        <GridItem as="li" key={tech} surface="raised" shadow="sm" radius="lg" p="4">
          <p className="text-content-primary text-sm font-medium">{tech}</p>
        </GridItem>
      ))}
    </Grid>
  ),
};

// ── Playground ──────────────────────────────────────────────────
export const Playground: Story = {
  args: {
    cols: 3,
    gap: '4',
    align: 'stretch',
    justify: 'stretch',
    autoFlow: 'row',
    isInline: false,
  },
  render: (args) => (
    <Grid {...args}>
      {Array.from({ length: 6 }, (_, i) => (
        <Cell key={i}>{i + 1}</Cell>
      ))}
    </Grid>
  ),
};
```

---

## 13. Grid Composition Patterns

### App Shell (named areas)

```tsx
<Grid
  as="body"
  cols="240px 1fr"
  rows="64px 1fr"
  areas={`"sidebar header" "sidebar main"`}
  minH="screen"
  gap="0"
>
  <GridItem area="sidebar" as="aside" surface="muted" p="4">
    <VStack gap="1">{navItems}</VStack>
  </GridItem>
  <GridItem
    area="header"
    as="header"
    surface="raised"
    shadow="sm"
    px="6"
    display="flex"
    align="center"
    justify="between"
  >
    <Logo />
    <UserMenu />
  </GridItem>
  <GridItem area="main" as="main" p="8" overflowY="auto">
    {children}
  </GridItem>
</Grid>
```

### Responsive Card Grid

```tsx
<Grid cols="repeat(auto-fill, minmax(280px, 1fr))" gap="6">
  {products.map((product) => (
    <Box key={product.id} surface="raised" radius="xl" shadow="md" overflow="hidden">
      <Box as="img" src={product.image} w="full" h="48" className="object-cover" />
      <VStack p="5" gap="3">
        <HStack justify="between" align="start">
          <h3 className="text-content-primary font-semibold">{product.name}</h3>
          <Badge color="success" variant="soft">
            {product.badge}
          </Badge>
        </HStack>
        <p className="text-content-secondary text-sm">{product.description}</p>
        <HStack justify="between" align="center">
          <span className="text-content-primary text-lg font-bold">{product.price}</span>
          <Button size="sm" color="primary">
            Add to cart
          </Button>
        </HStack>
      </VStack>
    </Box>
  ))}
</Grid>
```

### Feature Grid (asymmetric hero)

```tsx
<Grid cols="1fr 1fr" rows="auto auto" gap="6">
  <GridItem colSpan={2}>
    <Box surface="raised" radius="2xl" shadow="lg" p="10">
      <h2>Hero feature — full width</h2>
    </Box>
  </GridItem>
  <Box surface="raised" radius="xl" shadow="md" p="6">
    <h3>Feature A</h3>
  </Box>
  <Box surface="raised" radius="xl" shadow="md" p="6">
    <h3>Feature B</h3>
  </Box>
</Grid>
```

### Dashboard Stats

```tsx
<Grid cols={4} gap="4">
  {stats.map((stat) => (
    <Box key={stat.label} surface="raised" radius="xl" shadow="sm" p="5">
      <VStack gap="1">
        <span className="text-content-secondary text-xs tracking-wide uppercase">{stat.label}</span>
        <span className="text-content-primary text-2xl font-bold">{stat.value}</span>
        <HStack gap="1" align="center">
          <span className="text-success text-xs">{stat.change}</span>
          <span className="text-content-tertiary text-xs">vs last month</span>
        </HStack>
      </VStack>
    </Box>
  ))}
</Grid>
```

---

## 14. Definition of Done Checklist

- [ ] Package created at `packages/components/grid/`
- [ ] Recipe created at `packages/core/theme/src/recipes/grid/grid.ts` (both `grid` and `gridItem`)
- [ ] Standalone BEM CSS created at `packages/core/theme/src/recipes/grid/grid.css`
- [ ] `index.ts` barrel exports `Grid`, `GridItem`, and all public types
- [ ] Exported through `@ideasui/react` master barrel
- [ ] `cols` number (1–12) resolves to `grid-cols-{n}` Tailwind class
- [ ] `cols` string resolves to `style.gridTemplateColumns` inline style
- [ ] `cols="none"` resolves to `grid-cols-none`
- [ ] `rows` number (1–6) resolves to `grid-rows-{n}` Tailwind class
- [ ] `rows` string resolves to `style.gridTemplateRows` inline style
- [ ] `areas` always resolves to `style.gridTemplateAreas`
- [ ] `GridItem area` resolves to `style.gridArea`
- [ ] `colSpan="full"` → `grid-column: 1 / -1`
- [ ] `rowSpan="full"` → `grid-row: 1 / -1`
- [ ] All `colSpan` values 1–12 implemented and verified
- [ ] All `rowSpan` values 1–6 implemented and verified
- [ ] All `colStart` / `colEnd` values 1–13 + `auto` implemented
- [ ] All `rowStart` / `rowEnd` values 1–7 + `auto` implemented
- [ ] All 5 `align` (align-items) values implemented
- [ ] All 4 `justify` (justify-items) values implemented
- [ ] All 7 `alignContent` values implemented
- [ ] All 7 `justifyContent` values implemented
- [ ] All 5 `autoFlow` values implemented
- [ ] All 4 `autoCols` / `autoRows` values implemented
- [ ] `isInline=true` switches to `inline-grid`
- [ ] `alignSelf` / `justifySelf` on `GridItem` override parent alignment
- [ ] All `Box` props pass through on both `Grid` and `GridItem`
- [ ] Polymorphic `as` prop works on both `Grid` and `GridItem`
- [ ] `autoFlow="dense"` visual reordering hazard documented in A11y section
- [ ] `displayName` set on both components (`IdeasUI.Grid`, `IdeasUI.GridItem`)
- [ ] `data-slot="grid"` on `Grid` root, `data-slot="grid-item"` on `GridItem` root
- [ ] All semantic OKLCH tokens used — no hardcoded colors or `dark:` prefixes
- [ ] `vitest-axe` passes with 0 violations (basic, spanning, ul+li, named areas, auto-fill)
- [ ] Visual vs DOM order hazard documented for `colStart`/`rowStart` reordering
- [ ] Storybook stories created (`EqualColumns`, `AsymmetricColumns`, `Spanning`, `AutoFillResponsive`, `NamedAreas`, `ExplicitPlacement`, `AutoFlowDense`, `Alignment`, `CardGrid`, `MasonryStyle`, `SemanticListGrid`, `Playground`)
- [ ] Composition patterns documented (App Shell, Responsive Card Grid, Feature Grid, Dashboard Stats)
- [ ] Documentation page created at `apps/docs/content/react/components/(layout)/grid.mdx`
- [ ] Monorepo `pnpm typecheck` and `pnpm lint` pass cleanly
