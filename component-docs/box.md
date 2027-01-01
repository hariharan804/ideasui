# Box Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `Box` (Single / Primitive)
- **Package:** `@ideasui/box`
- **Directory:** `packages/components/box/`
- **Primary Exports:** `Box`
- **Category:** Layout / Primitive
- **Recipe Location:** `packages/core/theme/src/recipes/box/box.ts`

### Purpose

`Box` is the foundational layout primitive for IdeasUI applications. It is a polymorphic, theme-aware `<div>` replacement that accepts an `as` prop to render as any HTML element or React component, while applying design-system spacing, surface, border, shadow, and radius tokens via props. It is the building block for all layout compositions — cards, panels, sections, containers, and custom regions.

Key Features:

- **Polymorphic `as` prop** — renders as any HTML element (`div`, `section`, `article`, `aside`, `main`, `header`, `footer`, `nav`, `span`, `ul`, `li`, etc.) or any React component
- **Spacing props** — `p`, `px`, `py`, `pt`, `pr`, `pb`, `pl`, `m`, `mx`, `my`, `mt`, `mr`, `mb`, `ml` mapped to design-system spacing scale
- **Surface / background** — `surface` prop maps to semantic surface tokens (`default`, `muted`, `subtle`, `raised`, `overlay`)
- **Border** — `border`, `borderColor`, `borderStyle` props
- **Border radius** — `radius` prop (`none`, `sm`, `md`, `lg`, `xl`, `2xl`, `full`)
- **Shadow** — `shadow` prop (`none`, `sm`, `md`, `lg`, `xl`)
- **Display** — `display` prop (`block`, `inline`, `inline-block`, `flex`, `inline-flex`, `grid`, `inline-grid`, `none`)
- **Width / Height** — `w`, `h`, `minW`, `minH`, `maxW`, `maxH` mapped to spacing/sizing scale
- **Overflow** — `overflow`, `overflowX`, `overflowY`
- **Position** — `position` prop (`static`, `relative`, `absolute`, `fixed`, `sticky`)
- **`isDisabled`** — `aria-disabled` + `pointer-events: none` + reduced opacity
- **`srOnly`** — visually hidden but accessible (screen-reader only)
- Semantic OKLCH surface tokens — no hardcoded colors or `dark:` prefixes
- `data-slot="box"` for CSS targeting
- Zero-violation `vitest-axe` accessibility testing

### Design Philosophy

`Box` is intentionally **not a styled component** — it carries no visual opinion by default. It is a constraint-respecting layout primitive that maps a curated set of layout props to design-system tokens. Anything not covered by its props is handled via `className` (Tailwind utilities) or `style` (inline CSS). This keeps the API minimal while remaining fully extensible.

---

## 2. Package Architecture & Directory Map

```
packages/components/box/
├── src/
│   ├── box.tsx           ← Box component
│   ├── box.types.ts      ← Full TypeScript interfaces with JSDoc
│   └── index.ts          ← Barrel export (public API only)
├── __tests__/
│   └── box.test.tsx      ← Vitest + Testing Library + vitest-axe
├── stories/
│   └── box.stories.tsx   ← Storybook stories
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/
└── box.ts                ← Tailwind Variants tv() recipe

packages/core/styles/src/components/
└── box.css               ← Standalone BEM CSS rules
```

### Dependency Flow

```
@ideasui/box   → @ideasui/theme, @ideasui/utils
@ideasui/react → @ideasui/box (re-export in master barrel)
```

> **Rule:** `@ideasui/box` MUST NOT import directly from other component directories. Use `workspace:*` for internal monorepo dependencies in `package.json`.

---

## 3. Component Architecture

`Box` is a **single polymorphic primitive** — no context, no sub-components, no selection state. The `as` prop controls the rendered element. All layout props are resolved to CSS custom property overrides or Tailwind utility classes via the recipe. Unknown props are forwarded to the underlying element.

### Slot Map

| Element | `data-slot` | Default Element | Notes                     |
| ------- | ----------- | --------------- | ------------------------- |
| Root    | `box`       | `<div>`         | Any element via `as` prop |

### Anatomy

```
Box (div by default, or any element via `as`)
└── {children}
```

### Polymorphic `as` Prop

`Box` uses a generic `as` prop that accepts:

- Any HTML tag string: `'div'`, `'section'`, `'article'`, `'aside'`, `'main'`, `'header'`, `'footer'`, `'nav'`, `'span'`, `'ul'`, `'ol'`, `'li'`, `'p'`, `'figure'`, etc.
- Any React component: `NextLink`, `RouterLink`, motion components, etc.

When `as` is a string, the props are typed as the corresponding `HTMLAttributes`. When `as` is a component, the component's own props are merged.

### Usage Patterns

```
Pattern 1 — Basic layout container
  <Box p="6" surface="default" radius="lg" shadow="md">
    Content
  </Box>

Pattern 2 — Semantic section
  <Box as="section" p="8" maxW="prose">
    <h2>Section heading</h2>
  </Box>

Pattern 3 — Card
  <Box surface="raised" radius="xl" shadow="md" p="6" border borderColor="default">
    Card content
  </Box>

Pattern 4 — Flex row
  <Box display="flex" gap="4" align="center">
    <Avatar />
    <span>Name</span>
  </Box>

Pattern 5 — Screen-reader only
  <Box srOnly>Skip to main content</Box>

Pattern 6 — As a Next.js Link
  <Box as={NextLink} href="/dashboard" display="flex" p="4" radius="md">
    Dashboard
  </Box>
```

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { Box } from '@ideasui/react';

// Default div
<Box p="4">Content</Box>

// Semantic HTML
<Box as="section" py="12" px="6">Section</Box>
<Box as="article" p="8">Article</Box>
<Box as="aside" p="4" surface="muted">Sidebar</Box>
<Box as="main" p="6">Main content</Box>
<Box as="header" px="6" py="4" surface="raised" shadow="sm">Header</Box>
<Box as="footer" px="6" py="8" surface="muted">Footer</Box>
<Box as="nav" px="4" py="2">Nav</Box>
<Box as="ul" p="0" m="0">List</Box>
<Box as="li" px="4" py="2">Item</Box>

// Spacing — padding
<Box p="4">All sides</Box>
<Box px="6" py="4">Horizontal + vertical</Box>
<Box pt="2" pr="4" pb="2" pl="4">Individual sides</Box>

// Spacing — margin
<Box mt="8" mb="4">Vertical margin</Box>
<Box mx="auto">Centered</Box>

// Surface
<Box surface="default">Default surface</Box>
<Box surface="muted">Muted surface</Box>
<Box surface="subtle">Subtle surface</Box>
<Box surface="raised">Raised surface (card)</Box>
<Box surface="overlay">Overlay surface (modal, popover)</Box>

// Border
<Box border>Default border</Box>
<Box border borderColor="primary">Primary border</Box>
<Box border borderColor="danger" borderStyle="dashed">Dashed danger border</Box>

// Radius
<Box radius="none">No radius</Box>
<Box radius="sm">Small radius</Box>
<Box radius="md">Medium radius</Box>
<Box radius="lg">Large radius</Box>
<Box radius="xl">XL radius</Box>
<Box radius="2xl">2XL radius</Box>
<Box radius="full">Full (pill)</Box>

// Shadow
<Box shadow="none">No shadow</Box>
<Box shadow="sm">Small shadow</Box>
<Box shadow="md">Medium shadow</Box>
<Box shadow="lg">Large shadow</Box>
<Box shadow="xl">XL shadow</Box>

// Display
<Box display="flex" gap="4">Flex row</Box>
<Box display="grid" gap="4">Grid</Box>
<Box display="inline-flex" gap="2">Inline flex</Box>

// Flex layout props
<Box display="flex" direction="column" align="center" justify="between" gap="4">
  Flex column
</Box>

// Grid layout props
<Box display="grid" cols={3} gap="4">
  Grid 3 cols
</Box>

// Width / Height
<Box w="full" h="screen">Full viewport</Box>
<Box w="64" h="32">Fixed size</Box>
<Box maxW="prose" mx="auto">Prose width centered</Box>
<Box minH="screen">Min full height</Box>

// Overflow
<Box overflow="hidden" radius="lg">Clipped content</Box>
<Box overflowY="auto" h="64">Scrollable</Box>

// Position
<Box position="relative">Relative</Box>
<Box position="sticky" pt="0">Sticky header</Box>

// Disabled
<Box isDisabled p="4" surface="muted">Disabled region</Box>

// Screen-reader only
<Box srOnly>Accessible hidden text</Box>

// Composition — Card
<Box surface="raised" radius="xl" shadow="md" p="6" border borderColor="default" overflow="hidden">
  <Box as="header" pb="4" mb="4" border borderColor="default" borderStyle="solid">
    <h3>Card title</h3>
  </Box>
  <Box>Card body</Box>
</Box>
```

### TypeScript Definition (`box.types.ts`)

```tsx
import type { CSSProperties, ElementType, ComponentPropsWithRef, ReactNode } from 'react';

export type BoxSpacing =
  | '0'
  | 'px'
  | '0.5'
  | '1'
  | '1.5'
  | '2'
  | '2.5'
  | '3'
  | '3.5'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9'
  | '10'
  | '11'
  | '12'
  | '14'
  | '16'
  | '20'
  | '24'
  | '28'
  | '32'
  | '36'
  | '40'
  | '44'
  | '48'
  | '52'
  | '56'
  | '60'
  | '64'
  | '72'
  | '80'
  | '96'
  | 'auto';

export type BoxSizing =
  | BoxSpacing
  | 'full'
  | 'screen'
  | 'svh'
  | 'lvh'
  | 'dvh'
  | 'min'
  | 'max'
  | 'fit'
  | 'prose'
  | '1/2'
  | '1/3'
  | '2/3'
  | '1/4'
  | '3/4';

export type BoxSurface = 'default' | 'muted' | 'subtle' | 'raised' | 'overlay';
export type BoxRadius = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
export type BoxShadow = 'none' | 'sm' | 'md' | 'lg' | 'xl';
export type BoxDisplay =
  'block' | 'inline' | 'inline-block' | 'flex' | 'inline-flex' | 'grid' | 'inline-grid' | 'none';
export type BoxPosition = 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky';
export type BoxOverflow = 'auto' | 'hidden' | 'visible' | 'scroll' | 'clip';
export type BoxDirection = 'row' | 'row-reverse' | 'column' | 'column-reverse';
export type BoxAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline';
export type BoxJustify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
export type BoxWrap = 'wrap' | 'nowrap' | 'wrap-reverse';
export type BoxBorderColor = 'default' | 'primary' | 'neutral' | 'success' | 'warning' | 'danger';
export type BoxBorderStyle = 'solid' | 'dashed' | 'dotted';

/**
 * Polymorphic Box props.
 * `as` defaults to `'div'`.
 */
export type BoxProps<T extends ElementType = 'div'> = {
  /**
   * The HTML element or React component to render as.
   * @default 'div'
   */
  readonly as?: T;

  // ── Spacing ──────────────────────────────────────────────────
  /** Padding — all sides */
  readonly p?: BoxSpacing;
  /** Padding — horizontal (left + right) */
  readonly px?: BoxSpacing;
  /** Padding — vertical (top + bottom) */
  readonly py?: BoxSpacing;
  /** Padding top */
  readonly pt?: BoxSpacing;
  /** Padding right */
  readonly pr?: BoxSpacing;
  /** Padding bottom */
  readonly pb?: BoxSpacing;
  /** Padding left */
  readonly pl?: BoxSpacing;
  /** Margin — all sides */
  readonly m?: BoxSpacing;
  /** Margin — horizontal */
  readonly mx?: BoxSpacing;
  /** Margin — vertical */
  readonly my?: BoxSpacing;
  /** Margin top */
  readonly mt?: BoxSpacing;
  /** Margin right */
  readonly mr?: BoxSpacing;
  /** Margin bottom */
  readonly mb?: BoxSpacing;
  /** Margin left */
  readonly ml?: BoxSpacing;
  /** Gap (flex/grid) */
  readonly gap?: BoxSpacing;
  /** Column gap (flex/grid) */
  readonly gapX?: BoxSpacing;
  /** Row gap (flex/grid) */
  readonly gapY?: BoxSpacing;

  // ── Sizing ───────────────────────────────────────────────────
  /** Width */
  readonly w?: BoxSizing;
  /** Height */
  readonly h?: BoxSizing;
  /** Min width */
  readonly minW?: BoxSizing;
  /** Min height */
  readonly minH?: BoxSizing;
  /** Max width */
  readonly maxW?: BoxSizing;
  /** Max height */
  readonly maxH?: BoxSizing;

  // ── Surface ──────────────────────────────────────────────────
  /**
   * Background surface token.
   * Maps to `---ideasui-color-surface-{value}`.
   */
  readonly surface?: BoxSurface;

  // ── Border ───────────────────────────────────────────────────
  /** Renders a 1px border using `---ideasui-color-border-{borderColor}` token. */
  readonly border?: boolean;
  /** Border color token. Only applies when `border` is true. @default 'default' */
  readonly borderColor?: BoxBorderColor;
  /** Border style. Only applies when `border` is true. @default 'solid' */
  readonly borderStyle?: BoxBorderStyle;

  // ── Radius ───────────────────────────────────────────────────
  /** Border radius scale. */
  readonly radius?: BoxRadius;

  // ── Shadow ───────────────────────────────────────────────────
  /** Box shadow scale. */
  readonly shadow?: BoxShadow;

  // ── Layout ───────────────────────────────────────────────────
  /** CSS display value. */
  readonly display?: BoxDisplay;
  /** Flex direction. Only applies when `display` is flex. */
  readonly direction?: BoxDirection;
  /** Align items. Only applies when `display` is flex or grid. */
  readonly align?: BoxAlign;
  /** Justify content. Only applies when `display` is flex or grid. */
  readonly justify?: BoxJustify;
  /** Flex wrap. Only applies when `display` is flex. */
  readonly wrap?: BoxWrap;
  /** Grid template columns (number 1–12 or arbitrary string). */
  readonly cols?: number | string;
  /** Grid template rows (number 1–6 or arbitrary string). */
  readonly rows?: number | string;

  // ── Overflow ─────────────────────────────────────────────────
  /** Overflow — both axes. */
  readonly overflow?: BoxOverflow;
  /** Overflow — x axis. */
  readonly overflowX?: BoxOverflow;
  /** Overflow — y axis. */
  readonly overflowY?: BoxOverflow;

  // ── Position ─────────────────────────────────────────────────
  /** CSS position value. */
  readonly position?: BoxPosition;

  // ── State ────────────────────────────────────────────────────
  /**
   * Disables the box region. Sets `aria-disabled="true"` and
   * `pointer-events: none` with reduced opacity.
   * @default false
   */
  readonly isDisabled?: boolean;

  /**
   * Visually hides the element while keeping it accessible to screen readers.
   * Applies the standard `.sr-only` pattern.
   * @default false
   */
  readonly srOnly?: boolean;

  // ── Standard ─────────────────────────────────────────────────
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly children?: ReactNode;
} & Omit<ComponentPropsWithRef<T>, 'as' | 'color'>;
```

---

## 5. Design Tokens & Recipe (`packages/core/theme/src/recipes/box/box.ts`)

```tsx
import { tv, type VariantProps } from 'tailwind-variants';

export const box = tv({
  base: 'box-border',

  variants: {
    // ── Surface ────────────────────────────────────────────────
    surface: {
      default: 'bg-surface-default',
      muted: 'bg-surface-muted',
      subtle: 'bg-surface-subtle',
      raised: 'bg-surface-raised',
      overlay: 'bg-surface-overlay',
    },

    // ── Radius ─────────────────────────────────────────────────
    radius: {
      none: 'rounded-none',
      sm: 'rounded-sm',
      md: 'rounded-md',
      lg: 'rounded-lg',
      xl: 'rounded-xl',
      '2xl': 'rounded-2xl',
      full: 'rounded-full',
    },

    // ── Shadow ─────────────────────────────────────────────────
    shadow: {
      none: 'shadow-none',
      sm: 'shadow-sm',
      md: 'shadow-md',
      lg: 'shadow-lg',
      xl: 'shadow-xl',
    },

    // ── Display ────────────────────────────────────────────────
    display: {
      block: 'block',
      inline: 'inline',
      'inline-block': 'inline-block',
      flex: 'flex',
      'inline-flex': 'inline-flex',
      grid: 'grid',
      'inline-grid': 'inline-grid',
      none: 'hidden',
    },

    // ── Flex direction ─────────────────────────────────────────
    direction: {
      row: 'flex-row',
      'row-reverse': 'flex-row-reverse',
      column: 'flex-col',
      'column-reverse': 'flex-col-reverse',
    },

    // ── Align items ────────────────────────────────────────────
    align: {
      start: 'items-start',
      center: 'items-center',
      end: 'items-end',
      stretch: 'items-stretch',
      baseline: 'items-baseline',
    },

    // ── Justify content ────────────────────────────────────────
    justify: {
      start: 'justify-start',
      center: 'justify-center',
      end: 'justify-end',
      between: 'justify-between',
      around: 'justify-around',
      evenly: 'justify-evenly',
    },

    // ── Flex wrap ──────────────────────────────────────────────
    wrap: {
      wrap: 'flex-wrap',
      nowrap: 'flex-nowrap',
      'wrap-reverse': 'flex-wrap-reverse',
    },

    // ── Overflow ───────────────────────────────────────────────
    overflow: {
      auto: 'overflow-auto',
      hidden: 'overflow-hidden',
      visible: 'overflow-visible',
      scroll: 'overflow-scroll',
      clip: 'overflow-clip',
    },
    overflowX: {
      auto: 'overflow-x-auto',
      hidden: 'overflow-x-hidden',
      visible: 'overflow-x-visible',
      scroll: 'overflow-x-scroll',
      clip: 'overflow-x-clip',
    },
    overflowY: {
      auto: 'overflow-y-auto',
      hidden: 'overflow-y-hidden',
      visible: 'overflow-y-visible',
      scroll: 'overflow-y-scroll',
      clip: 'overflow-y-clip',
    },

    // ── Position ───────────────────────────────────────────────
    position: {
      static: 'static',
      relative: 'relative',
      absolute: 'absolute',
      fixed: 'fixed',
      sticky: 'sticky',
    },

    // ── Border ─────────────────────────────────────────────────
    border: {
      true: 'border border-solid',
    },
    borderColor: {
      default: 'border-border-default',
      primary: 'border-primary',
      neutral: 'border-neutral',
      success: 'border-success',
      warning: 'border-warning',
      danger: 'border-danger',
    },
    borderStyle: {
      solid: 'border-solid',
      dashed: 'border-dashed',
      dotted: 'border-dotted',
    },

    // ── State ──────────────────────────────────────────────────
    isDisabled: {
      true: 'opacity-50 pointer-events-none cursor-not-allowed',
    },
    srOnly: {
      true: 'sr-only',
    },
  },

  defaultVariants: {
    border: false,
    borderColor: 'default',
    borderStyle: 'solid',
    isDisabled: false,
    srOnly: false,
  },
});

export type BoxVariants = VariantProps<typeof box>;
export type BoxReturnType = ReturnType<typeof box>;
```

> **Note on spacing/sizing props:** `p`, `px`, `py`, `pt`, `pr`, `pb`, `pl`, `m`, `mx`, `my`, `mt`, `mr`, `mb`, `ml`, `gap`, `gapX`, `gapY`, `w`, `h`, `minW`, `minH`, `maxW`, `maxH`, `cols`, `rows` are resolved in the component implementation via a `resolveSpacing()` utility that maps the prop value to the corresponding Tailwind class string (e.g. `p="4"` → `"p-4"`, `maxW="prose"` → `"max-w-prose"`). These are not modeled as `tv()` variants to avoid the combinatorial explosion of 30+ spacing values × 20+ props.

---

## 6. Component Implementation

### Box (`box.tsx`)

```tsx
'use client';

import type { BoxProps } from './box.types';
import type { ElementType, JSX } from 'react';

import { forwardRef } from 'react';
import { box as boxRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

/** Maps a spacing/sizing value to its Tailwind class prefix. */
function sp(prefix: string, value: string | number | undefined): string {
  if (value === undefined || value === null) return '';
  return `${prefix}-${value}`;
}

/** Maps grid cols/rows count to Tailwind class. */
function gridCols(cols: number | string | undefined): string {
  if (!cols) return '';
  if (typeof cols === 'number' && cols >= 1 && cols <= 12) return `grid-cols-${cols}`;
  return `grid-cols-[${cols}]`;
}
function gridRows(rows: number | string | undefined): string {
  if (!rows) return '';
  if (typeof rows === 'number' && rows >= 1 && rows <= 6) return `grid-rows-${rows}`;
  return `grid-rows-[${rows}]`;
}

const DEFAULT_TAG = 'div';

export const Box = forwardRef(
  <T extends ElementType = 'div'>(
    {
      as,
      // spacing
      p,
      px,
      py,
      pt,
      pr,
      pb,
      pl,
      m,
      mx,
      my,
      mt,
      mr,
      mb,
      ml,
      gap,
      gapX,
      gapY,
      // sizing
      w,
      h,
      minW,
      minH,
      maxW,
      maxH,
      // layout
      surface,
      border,
      borderColor = 'default',
      borderStyle = 'solid',
      radius,
      shadow,
      display,
      direction,
      align,
      justify,
      wrap,
      cols,
      rows,
      overflow,
      overflowX,
      overflowY,
      position,
      // state
      isDisabled = false,
      srOnly = false,
      // html
      className,
      style,
      children,
      ...properties
    }: BoxProps<T>,
    reference: React.Ref<Element>,
  ): JSX.Element => {
    const Tag = (as ?? DEFAULT_TAG) as ElementType;

    const recipeClass = boxRecipe({
      surface,
      radius,
      shadow,
      display,
      direction,
      align,
      justify,
      wrap,
      overflow,
      overflowX,
      overflowY,
      position,
      border: border ? true : undefined,
      borderColor: border ? borderColor : undefined,
      borderStyle: border ? borderStyle : undefined,
      isDisabled,
      srOnly,
    });

    const spacingClasses = cn(
      sp('p', p),
      sp('px', px),
      sp('py', py),
      sp('pt', pt),
      sp('pr', pr),
      sp('pb', pb),
      sp('pl', pl),
      sp('m', m),
      sp('mx', mx),
      sp('my', my),
      sp('mt', mt),
      sp('mr', mr),
      sp('mb', mb),
      sp('ml', ml),
      sp('gap', gap),
      sp('gap-x', gapX),
      sp('gap-y', gapY),
      sp('w', w),
      sp('h', h),
      sp('min-w', minW),
      sp('min-h', minH),
      sp('max-w', maxW),
      sp('max-h', maxH),
      gridCols(cols),
      gridRows(rows),
    );

    return (
      <Tag
        ref={reference}
        className={cn(recipeClass, spacingClasses, className)}
        data-slot="box"
        data-disabled={isDisabled || undefined}
        aria-disabled={isDisabled ? 'true' : undefined}
        style={style}
        {...(properties as object)}
      >
        {children}
      </Tag>
    );
  },
) as <T extends ElementType = 'div'>(props: BoxProps<T>) => JSX.Element;

(Box as { displayName?: string }).displayName = 'IdeasUI.Box';
```

### Barrel Export (`index.ts`)

```tsx
export { Box } from './box';

export type {
  BoxProps,
  BoxSpacing,
  BoxSizing,
  BoxSurface,
  BoxRadius,
  BoxShadow,
  BoxDisplay,
  BoxPosition,
  BoxOverflow,
  BoxDirection,
  BoxAlign,
  BoxJustify,
  BoxWrap,
  BoxBorderColor,
  BoxBorderStyle,
} from './box.types';
```

---

## 7. Standalone BEM CSS Specification (`packages/core/theme/src/recipes/box/box.css`)

```css
/* ─── Box root ────────────────────────────────────────────────── */
.ideasui-box {
  box-sizing: border-box;
}

/* ─── Surface tokens ──────────────────────────────────────────── */
.ideasui-box--surface-default {
  background-color: oklch(var(---ideasui-color-surface-default));
}
.ideasui-box--surface-muted {
  background-color: oklch(var(---ideasui-color-surface-muted));
}
.ideasui-box--surface-subtle {
  background-color: oklch(var(---ideasui-color-surface-subtle));
}
.ideasui-box--surface-raised {
  background-color: oklch(var(---ideasui-color-surface-raised));
}
.ideasui-box--surface-overlay {
  background-color: oklch(var(---ideasui-color-surface-overlay));
}

/* ─── Border radius ───────────────────────────────────────────── */
.ideasui-box--radius-none {
  border-radius: 0;
}
.ideasui-box--radius-sm {
  border-radius: var(--ideasui-radius-sm);
}
.ideasui-box--radius-md {
  border-radius: var(--ideasui-radius-md);
}
.ideasui-box--radius-lg {
  border-radius: var(--ideasui-radius-lg);
}
.ideasui-box--radius-xl {
  border-radius: var(--ideasui-radius-xl);
}
.ideasui-box--radius-2xl {
  border-radius: var(--ideasui-radius-2xl);
}
.ideasui-box--radius-full {
  border-radius: 9999px;
}

/* ─── Shadow ──────────────────────────────────────────────────── */
.ideasui-box--shadow-none {
  box-shadow: none;
}
.ideasui-box--shadow-sm {
  box-shadow: var(--ideasui-shadow-sm);
}
.ideasui-box--shadow-md {
  box-shadow: var(--ideasui-shadow-md);
}
.ideasui-box--shadow-lg {
  box-shadow: var(--ideasui-shadow-lg);
}
.ideasui-box--shadow-xl {
  box-shadow: var(--ideasui-shadow-xl);
}

/* ─── Border ──────────────────────────────────────────────────── */
.ideasui-box--border {
  border-width: 1px;
  border-style: solid;
}
.ideasui-box--border-dashed {
  border-style: dashed;
}
.ideasui-box--border-dotted {
  border-style: dotted;
}

.ideasui-box--border-default {
  border-color: oklch(var(---ideasui-color-border-default));
}
.ideasui-box--border-primary {
  border-color: oklch(var(---ideasui-color-primary));
}
.ideasui-box--border-neutral {
  border-color: oklch(var(---ideasui-color-neutral));
}
.ideasui-box--border-success {
  border-color: oklch(var(---ideasui-color-success));
}
.ideasui-box--border-warning {
  border-color: oklch(var(---ideasui-color-warning));
}
.ideasui-box--border-danger {
  border-color: oklch(var(---ideasui-color-danger));
}

/* ─── Disabled ────────────────────────────────────────────────── */
.ideasui-box--disabled {
  opacity: 0.5;
  pointer-events: none;
  cursor: not-allowed;
}

/* ─── Screen-reader only ──────────────────────────────────────── */
.ideasui-box--sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
```

---

## 8. All Variants Reference

### Surface Tokens

| `surface` | Token                              | Use case                              |
| --------- | ---------------------------------- | ------------------------------------- |
| `default` | `---ideasui-color-surface-default` | Standard page background              |
| `muted`   | `---ideasui-color-surface-muted`   | Sidebar, secondary panels, table rows |
| `subtle`  | `---ideasui-color-surface-subtle`  | Hover states, zebra stripes           |
| `raised`  | `---ideasui-color-surface-raised`  | Cards, dropdowns, popovers            |
| `overlay` | `---ideasui-color-surface-overlay` | Modals, drawers, tooltips             |

### Border Radius

| `radius` | Value                  | Use case                            |
| -------- | ---------------------- | ----------------------------------- |
| `none`   | `0`                    | Sharp-edged containers, table cells |
| `sm`     | `--ideasui-radius-sm`  | Inputs, tags                        |
| `md`     | `--ideasui-radius-md`  | Buttons, badges                     |
| `lg`     | `--ideasui-radius-lg`  | Cards, panels                       |
| `xl`     | `--ideasui-radius-xl`  | Large cards, modals                 |
| `2xl`    | `--ideasui-radius-2xl` | Hero sections, feature cards        |
| `full`   | `9999px`               | Pills, avatars, circular buttons    |

### Shadow Scale

| `shadow` | Token                 | Use case                         |
| -------- | --------------------- | -------------------------------- |
| `none`   | —                     | Flat surfaces                    |
| `sm`     | `--ideasui-shadow-sm` | Subtle elevation (inputs, chips) |
| `md`     | `--ideasui-shadow-md` | Cards, dropdowns                 |
| `lg`     | `--ideasui-shadow-lg` | Modals, popovers                 |
| `xl`     | `--ideasui-shadow-xl` | Drawers, full-screen overlays    |

### Spacing Scale

Spacing props (`p`, `px`, `py`, `pt`, `pr`, `pb`, `pl`, `m`, `mx`, `my`, `mt`, `mr`, `mb`, `ml`, `gap`, `gapX`, `gapY`) and sizing props (`w`, `h`, `minW`, `minH`, `maxW`, `maxH`) map directly to Tailwind's spacing/sizing scale:

| Value  | CSS       | Value    | CSS      |
| ------ | --------- | -------- | -------- |
| `'0'`  | `0px`     | `'8'`    | `2rem`   |
| `'px'` | `1px`     | `'10'`   | `2.5rem` |
| `'1'`  | `0.25rem` | `'12'`   | `3rem`   |
| `'2'`  | `0.5rem`  | `'16'`   | `4rem`   |
| `'3'`  | `0.75rem` | `'20'`   | `5rem`   |
| `'4'`  | `1rem`    | `'24'`   | `6rem`   |
| `'5'`  | `1.25rem` | `'32'`   | `8rem`   |
| `'6'`  | `1.5rem`  | `'auto'` | `auto`   |

Special sizing values: `'full'` (100%), `'screen'` (100vw/vh), `'prose'` (65ch), `'min'`, `'max'`, `'fit'`, `'1/2'`, `'1/3'`, `'2/3'`, `'1/4'`, `'3/4'`.

---

## 9. Behavior Rules

| Behavior                                   | Rule                                                                                       |
| ------------------------------------------ | ------------------------------------------------------------------------------------------ |
| Default element                            | `<div>` — changed via `as` prop                                                            |
| `as` string                                | Renders the specified HTML element; props are typed accordingly                            |
| `as` component                             | Renders the component; its own props are merged with `BoxProps`                            |
| Spacing props                              | Resolved to Tailwind classes via `resolveSpacing()` — not `tv()` variants                  |
| `border=true`                              | Applies `border-width: 1px` + `border-style` + `border-color` token                        |
| `border=false` (default)                   | `borderColor` and `borderStyle` are ignored                                                |
| `isDisabled=true`                          | `aria-disabled="true"` + `data-disabled` + `opacity-50 pointer-events-none`                |
| `srOnly=true`                              | Applies `.sr-only` pattern — visually hidden, accessible to screen readers                 |
| `display="none"`                           | Applies `display: none` — element is removed from layout AND accessibility tree            |
| `srOnly` vs `display="none"`               | Use `srOnly` to hide visually but keep accessible; use `display="none"` to hide completely |
| `cols` / `rows`                            | Only meaningful when `display="grid"` or `display="inline-grid"`                           |
| `direction` / `align` / `justify` / `wrap` | Only meaningful when `display="flex"` or `display="inline-flex"`                           |
| `className`                                | Merged last — consumer Tailwind utilities override recipe classes                          |
| `style`                                    | Forwarded directly — use for dynamic values not covered by props                           |
| `data-slot`                                | Always `"box"` on the root element                                                         |
| `displayName`                              | `'IdeasUI.Box'`                                                                            |

---

## 10. Box vs Other Primitives — Decision Guide

| Concern                        | `Box`                                      | `Link`          | `Button`        | `Divider` |
| ------------------------------ | ------------------------------------------ | --------------- | --------------- | --------- |
| **Layout container**           | Yes — primary use case                     | No              | No              | No        |
| **Navigation**                 | Only via `as={NextLink}`                   | Yes — preferred | No              | No        |
| **Action / click**             | Only via `as="button"` (avoid)             | No              | Yes — preferred | No        |
| **Semantic HTML**              | Yes — `as="section"`, `as="article"`, etc. | No              | No              | No        |
| **Visual separator**           | No                                         | No              | No              | Yes       |
| **Spacing / surface / shadow** | Yes — all via props                        | No              | No              | No        |
| **Polymorphic**                | Yes — any element                          | No              | No              | No        |

### When to use `Box` vs a semantic component

| Scenario               | Use                                                     |
| ---------------------- | ------------------------------------------------------- |
| Generic layout wrapper | `<Box>`                                                 |
| Card / panel           | `<Box surface="raised" radius="xl" shadow="md">`        |
| Page section           | `<Box as="section">`                                    |
| Sidebar                | `<Box as="aside" surface="muted">`                      |
| Navigation region      | `<Box as="nav">`                                        |
| Main content area      | `<Box as="main">`                                       |
| Visually hidden text   | `<Box srOnly>`                                          |
| Scrollable region      | `<Box overflow="auto" h="64">`                          |
| Full-viewport layout   | `<Box display="flex" direction="column" minH="screen">` |
| Navigating to a URL    | `<Link>` — not `<Box as="a">`                           |
| Triggering an action   | `<Button>` — not `<Box as="button">`                    |

> **Rule:** Prefer `<Link>` for navigation and `<Button>` for actions. Use `<Box as="a">` or `<Box as="button">` only when you need the full layout prop system on a native interactive element and the dedicated component is insufficient.

---

## 11. Accessibility Requirements (WCAG 2.1 AA)

- **Semantic `as` prop**: When using `Box` for landmark regions, always use the correct semantic element: `as="main"` (one per page), `as="nav"` (with `aria-label` if multiple), `as="aside"` (complementary content), `as="section"` (with `aria-labelledby`), `as="article"` (self-contained content), `as="header"`, `as="footer"`.
- **`isDisabled`**: Sets `aria-disabled="true"` on the container. This signals to screen readers that the region is disabled. Does NOT prevent keyboard focus on focusable children — add `tabIndex={-1}` to children if needed.
- **`srOnly`**: Implements the standard visually-hidden pattern — element is in the DOM and accessible to screen readers but invisible to sighted users. Use for skip links, supplementary context, and off-screen labels.
- **`display="none"`**: Removes the element from both visual layout and the accessibility tree. Screen readers will not announce it. Use only when the content should be completely hidden.
- **`as="div"` for interactive regions**: If a `Box` wraps interactive content and needs keyboard interaction, add `role`, `tabIndex`, and keyboard event handlers explicitly. `Box` does not add these automatically.
- **Landmark roles**: `<Box as="nav">` renders `<nav>` with implicit `role="navigation"`. If multiple `<nav>` elements exist on a page, add `aria-label` to distinguish them.
- **`aria-label` on `Box`**: Supported via prop spread — use for landmark regions that need a descriptive label (e.g. `<Box as="section" aria-labelledby="section-heading">`).
- **Contrast**: `Box` itself has no text — contrast requirements apply to child content. Surface tokens are designed to maintain sufficient contrast with `--ideasui-color-content-primary` text.
- **`prefers-reduced-motion`**: `Box` has no transitions by default. Any animations added via `className` should respect the global `@media (prefers-reduced-motion: reduce)` rule.
- **A11y Tests (`vitest-axe`)**:

```tsx
import { render } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Box } from '../src';

it('default box has zero a11y violations', async () => {
  const { container } = render(<Box p="4">Content</Box>);
  expect(await axe(container)).toHaveNoViolations();
});

it('semantic section box has zero a11y violations', async () => {
  const { container } = render(
    <Box as="section" aria-labelledby="heading">
      <h2 id="heading">Section</h2>
      <p>Content</p>
    </Box>,
  );
  expect(await axe(container)).toHaveNoViolations();
});

it('disabled box has zero a11y violations', async () => {
  const { container } = render(
    <Box isDisabled p="4">
      Disabled region
    </Box>,
  );
  expect(await axe(container)).toHaveNoViolations();
});

it('sr-only box has zero a11y violations', async () => {
  const { container } = render(<Box srOnly>Screen reader only text</Box>);
  expect(await axe(container)).toHaveNoViolations();
});

it('nav box with aria-label has zero a11y violations', async () => {
  const { container } = render(
    <Box as="nav" aria-label="Main navigation">
      <a href="/">Home</a>
    </Box>,
  );
  expect(await axe(container)).toHaveNoViolations();
});
```

---

## 12. Storybook Stories (`box.stories.tsx`)

```tsx
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '../src';

const meta: Meta<typeof Box> = {
  title: 'Primitives/Box',
  component: Box,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Box>;

// ── Default ─────────────────────────────────────────────────────
export const Default: Story = {
  render: () => (
    <Box p="6" surface="raised" radius="lg" shadow="md">
      <p className="text-content-primary text-sm">Default Box</p>
    </Box>
  ),
};

// ── Surfaces ────────────────────────────────────────────────────
export const Surfaces: Story = {
  render: () => (
    <Box display="flex" direction="column" gap="4">
      {(['default', 'muted', 'subtle', 'raised', 'overlay'] as const).map((surface) => (
        <Box key={surface} surface={surface} p="4" radius="md" border>
          <p className="text-content-primary text-sm font-medium">surface="{surface}"</p>
        </Box>
      ))}
    </Box>
  ),
};

// ── Radius ──────────────────────────────────────────────────────
export const Radius: Story = {
  render: () => (
    <Box display="flex" wrap="wrap" gap="4">
      {(['none', 'sm', 'md', 'lg', 'xl', '2xl', 'full'] as const).map((radius) => (
        <Box
          key={radius}
          radius={radius}
          surface="raised"
          shadow="sm"
          p="4"
          w="32"
          h="16"
          display="flex"
          align="center"
          justify="center"
        >
          <p className="text-content-secondary text-xs">{radius}</p>
        </Box>
      ))}
    </Box>
  ),
};

// ── Shadow ──────────────────────────────────────────────────────
export const Shadow: Story = {
  render: () => (
    <Box display="flex" wrap="wrap" gap="8" p="8">
      {(['none', 'sm', 'md', 'lg', 'xl'] as const).map((shadow) => (
        <Box
          key={shadow}
          shadow={shadow}
          surface="raised"
          radius="lg"
          p="6"
          w="32"
          h="20"
          display="flex"
          align="center"
          justify="center"
        >
          <p className="text-content-secondary text-xs">{shadow}</p>
        </Box>
      ))}
    </Box>
  ),
};

// ── Spacing ─────────────────────────────────────────────────────
export const Spacing: Story = {
  render: () => (
    <Box display="flex" direction="column" gap="4">
      {(['2', '4', '6', '8', '12'] as const).map((size) => (
        <Box key={size} p={size} surface="muted" radius="md" border>
          <p className="text-content-secondary text-xs">p="{size}"</p>
        </Box>
      ))}
    </Box>
  ),
};

// ── Border ──────────────────────────────────────────────────────
export const Border: Story = {
  render: () => (
    <Box display="flex" direction="column" gap="4">
      {(['default', 'primary', 'neutral', 'success', 'warning', 'danger'] as const).map((color) => (
        <Box key={color} border borderColor={color} p="4" radius="md">
          <p className="text-content-secondary text-xs">borderColor="{color}"</p>
        </Box>
      ))}
      <Box border borderColor="primary" borderStyle="dashed" p="4" radius="md">
        <p className="text-content-secondary text-xs">borderStyle="dashed"</p>
      </Box>
      <Box border borderColor="neutral" borderStyle="dotted" p="4" radius="md">
        <p className="text-content-secondary text-xs">borderStyle="dotted"</p>
      </Box>
    </Box>
  ),
};

// ── Flex Layout ─────────────────────────────────────────────────
export const FlexLayout: Story = {
  render: () => (
    <Box display="flex" direction="column" gap="6">
      <Box display="flex" gap="4" align="center" surface="muted" p="4" radius="md">
        {['A', 'B', 'C'].map((l) => (
          <Box
            key={l}
            surface="raised"
            shadow="sm"
            radius="md"
            p="4"
            w="12"
            h="12"
            display="flex"
            align="center"
            justify="center"
          >
            <span className="text-content-primary text-sm font-semibold">{l}</span>
          </Box>
        ))}
      </Box>
      <Box display="flex" justify="between" align="center" surface="muted" p="4" radius="md">
        <span className="text-content-primary text-sm">Left</span>
        <span className="text-content-primary text-sm">Right</span>
      </Box>
      <Box display="flex" wrap="wrap" gap="3" surface="muted" p="4" radius="md">
        {Array.from({ length: 8 }, (_, i) => (
          <Box key={i} surface="raised" shadow="sm" radius="md" p="3">
            <span className="text-content-secondary text-xs">Item {i + 1}</span>
          </Box>
        ))}
      </Box>
    </Box>
  ),
};

// ── Grid Layout ─────────────────────────────────────────────────
export const GridLayout: Story = {
  render: () => (
    <Box display="flex" direction="column" gap="6">
      <Box display="grid" cols={3} gap="4">
        {Array.from({ length: 6 }, (_, i) => (
          <Box key={i} surface="raised" shadow="sm" radius="md" p="4">
            <p className="text-content-secondary text-xs">Col {i + 1}</p>
          </Box>
        ))}
      </Box>
      <Box display="grid" cols={2} gap="4">
        {Array.from({ length: 4 }, (_, i) => (
          <Box key={i} surface="muted" radius="md" p="4">
            <p className="text-content-secondary text-xs">Item {i + 1}</p>
          </Box>
        ))}
      </Box>
    </Box>
  ),
};

// ── Semantic HTML ────────────────────────────────────────────────
export const SemanticHTML: Story = {
  render: () => (
    <Box display="flex" direction="column" gap="4">
      <Box
        as="header"
        surface="raised"
        shadow="sm"
        px="6"
        py="4"
        display="flex"
        align="center"
        justify="between"
      >
        <span className="text-content-primary text-sm font-semibold">Header</span>
        <span className="text-content-secondary text-xs">nav items</span>
      </Box>
      <Box display="flex" gap="4">
        <Box as="aside" surface="muted" p="4" radius="md" w="48">
          <p className="text-content-secondary text-xs">Sidebar (aside)</p>
        </Box>
        <Box as="main" surface="default" p="4" radius="md" className="flex-1">
          <p className="text-content-secondary text-xs">Main content</p>
        </Box>
      </Box>
      <Box as="footer" surface="muted" px="6" py="4">
        <p className="text-content-secondary text-xs">Footer</p>
      </Box>
    </Box>
  ),
};

// ── Card Composition ─────────────────────────────────────────────
export const CardComposition: Story = {
  render: () => (
    <Box surface="raised" radius="xl" shadow="md" overflow="hidden" maxW="sm">
      <Box as="figure" h="40" surface="muted" display="flex" align="center" justify="center">
        <span className="text-content-tertiary text-sm">Image placeholder</span>
      </Box>
      <Box p="6" display="flex" direction="column" gap="3">
        <Box display="flex" align="center" justify="between">
          <h3 className="text-content-primary text-base font-semibold">Card Title</h3>
          <span className="text-content-secondary text-xs">Tag</span>
        </Box>
        <p className="text-content-secondary text-sm leading-relaxed">
          Card description text goes here. This is a composed layout using Box primitives.
        </p>
        <Box display="flex" gap="3" pt="2">
          <Box
            as="button"
            px="4"
            py="2"
            radius="md"
            surface="raised"
            border
            borderColor="primary"
            className="text-primary cursor-pointer text-sm font-medium"
          >
            Action
          </Box>
        </Box>
      </Box>
    </Box>
  ),
};

// ── Disabled ────────────────────────────────────────────────────
export const Disabled: Story = {
  render: () => (
    <Box display="flex" direction="column" gap="4">
      <Box isDisabled surface="raised" radius="lg" p="6" shadow="sm">
        <p className="text-content-primary text-sm">This region is disabled</p>
        <button className="text-primary mt-2 text-sm underline">
          Button inside (pointer-events blocked)
        </button>
      </Box>
      <Box surface="raised" radius="lg" p="6" shadow="sm">
        <p className="text-content-primary text-sm">This region is enabled</p>
      </Box>
    </Box>
  ),
};

// ── Screen-Reader Only ───────────────────────────────────────────
export const ScreenReaderOnly: Story = {
  render: () => (
    <Box display="flex" direction="column" gap="4">
      <Box srOnly>This text is only visible to screen readers — not rendered visually.</Box>
      <Box surface="muted" p="4" radius="md">
        <p className="text-content-primary text-sm">
          The sr-only Box above this is invisible but in the DOM.
        </p>
      </Box>
    </Box>
  ),
};

// ── Overflow Scroll ──────────────────────────────────────────────
export const OverflowScroll: Story = {
  render: () => (
    <Box overflowY="auto" h="48" surface="muted" radius="lg" p="4" border>
      {Array.from({ length: 20 }, (_, i) => (
        <Box
          key={i}
          py="2"
          border
          borderColor="default"
          borderStyle="dashed"
          px="3"
          radius="sm"
          mb="2"
        >
          <p className="text-content-secondary text-xs">Row {i + 1}</p>
        </Box>
      ))}
    </Box>
  ),
};

// ── Playground ──────────────────────────────────────────────────
export const Playground: Story = {
  args: {
    p: '6',
    surface: 'raised',
    radius: 'lg',
    shadow: 'md',
    border: false,
    isDisabled: false,
    srOnly: false,
    children: 'Box content',
  },
  render: (args) => <Box {...args} />,
};
```

---

## 13. Box Composition Patterns

Common real-world compositions built entirely from `Box`:

### Page Layout Shell

```tsx
<Box as="body" display="flex" direction="column" minH="screen" surface="default">
  <Box as="header" surface="raised" shadow="sm" px="6" py="4" position="sticky">
    {/* Navbar */}
  </Box>
  <Box display="flex" className="flex-1">
    <Box as="aside" w="64" surface="muted" p="4">
      {/* Sidebar */}
    </Box>
    <Box as="main" className="flex-1" p="8" maxW="5xl" mx="auto">
      {/* Page content */}
    </Box>
  </Box>
  <Box as="footer" surface="muted" px="6" py="8">
    {/* Footer */}
  </Box>
</Box>
```

### Card Grid

```tsx
<Box display="grid" cols={3} gap="6" p="8">
  {items.map((item) => (
    <Box key={item.id} surface="raised" radius="xl" shadow="md" overflow="hidden">
      <Box h="48" surface="muted" />
      <Box p="5" display="flex" direction="column" gap="2">
        <h3 className="text-content-primary font-semibold">{item.title}</h3>
        <p className="text-content-secondary text-sm">{item.description}</p>
      </Box>
    </Box>
  ))}
</Box>
```

### Modal Shell

```tsx
<Box
  position="fixed"
  display="flex"
  align="center"
  justify="center"
  className="inset-0 z-50"
  surface="overlay"
  style={{ backgroundColor: 'oklch(var(---ideasui-color-scrim) / 0.5)' }}
>
  <Box
    surface="raised"
    radius="2xl"
    shadow="xl"
    p="8"
    maxW="lg"
    w="full"
    role="dialog"
    aria-modal="true"
    aria-labelledby="modal-title"
  >
    {/* Modal content */}
  </Box>
</Box>
```

---

## 14. Definition of Done Checklist

- [ ] Package created at `packages/components/box/`
- [ ] Recipe created at `packages/core/theme/src/recipes/box/box.ts`
- [ ] Standalone BEM CSS created at `packages/core/theme/src/recipes/box/box.css`
- [ ] `index.ts` barrel exports `Box` and all public types
- [ ] Exported through `@ideasui/react` master barrel
- [ ] Polymorphic `as` prop works with all standard HTML elements
- [ ] Polymorphic `as` prop works with React components (Next.js Link, motion.div, etc.)
- [ ] TypeScript: `as="section"` narrows props to `HTMLAttributes<HTMLElement>` correctly
- [ ] All 5 `surface` tokens implemented and verified
- [ ] All 7 `radius` values implemented and verified
- [ ] All 5 `shadow` values implemented and verified
- [ ] All spacing props (`p`, `px`, `py`, `pt`, `pr`, `pb`, `pl`, `m`, `mx`, `my`, `mt`, `mr`, `mb`, `ml`, `gap`, `gapX`, `gapY`) resolve to correct Tailwind classes
- [ ] All sizing props (`w`, `h`, `minW`, `minH`, `maxW`, `maxH`) resolve to correct Tailwind classes
- [ ] `border=true` applies border with correct `borderColor` and `borderStyle`
- [ ] `border=false` (default) — `borderColor` and `borderStyle` are ignored
- [ ] All 8 `display` values implemented and verified
- [ ] `direction`, `align`, `justify`, `wrap` apply correctly when `display="flex"`
- [ ] `cols`, `rows` apply correctly when `display="grid"`
- [ ] All 5 `overflow` / `overflowX` / `overflowY` values implemented
- [ ] All 5 `position` values implemented
- [ ] `isDisabled=true` sets `aria-disabled="true"` + `data-disabled` + `opacity-50 pointer-events-none`
- [ ] `srOnly=true` applies visually-hidden pattern correctly
- [ ] `display="none"` hides element from layout and accessibility tree
- [ ] `className` prop merges correctly and overrides recipe classes
- [ ] `style` prop forwarded directly to element
- [ ] `data-slot="box"` rendered on root element
- [ ] `displayName` set to `'IdeasUI.Box'`
- [ ] All semantic OKLCH surface tokens used — no hardcoded colors or `dark:` prefixes
- [ ] `vitest-axe` passes with 0 violations (default, semantic section, disabled, sr-only, nav with aria-label)
- [ ] Semantic HTML landmark usage documented (main, nav, aside, header, footer, section, article)
- [ ] Storybook stories created (`Default`, `Surfaces`, `Radius`, `Shadow`, `Spacing`, `Border`, `FlexLayout`, `GridLayout`, `SemanticHTML`, `CardComposition`, `Disabled`, `ScreenReaderOnly`, `OverflowScroll`, `Playground`)
- [ ] Composition patterns documented (Page Layout Shell, Card Grid, Modal Shell)
- [ ] Documentation page created at `apps/docs/content/react/components/(layout)/box.mdx`
- [ ] Monorepo `pnpm typecheck` and `pnpm lint` pass cleanly
