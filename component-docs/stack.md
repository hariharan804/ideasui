# Stack Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `Stack` + `HStack` + `VStack` (Compound / Primitive)
- **Package:** `@ideasui/stack`
- **Directory:** `packages/components/stack/`
- **Primary Exports:** `Stack`, `HStack`, `VStack`
- **Category:** Layout / Primitive
- **Recipe Location:** `packages/core/theme/src/recipes/stack/stack.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/stack/stack.css`

### Purpose

`Stack` is a layout primitive that arranges children in a single axis (horizontal or vertical) with consistent spacing between them. It is a thin, opinionated wrapper over `Box` that removes the need to manually set `display="flex"`, `direction`, and `gap` on every layout. `HStack` and `VStack` are convenience aliases that pre-set the axis.

Key Features:

- `Stack` — configurable axis via `direction` prop (`row` / `column`, default `column`)
- `HStack` — horizontal stack alias (`direction="row"`)
- `VStack` — vertical stack alias (`direction="column"`)
- `gap` — spacing between children mapped to design-system spacing scale
- `align` — cross-axis alignment (`start`, `center`, `end`, `stretch`, `baseline`)
- `justify` — main-axis distribution (`start`, `center`, `end`, `between`, `around`, `evenly`)
- `wrap` — flex wrap (`wrap`, `nowrap`, `wrap-reverse`)
- `isInline` — switches to `inline-flex` instead of `flex`
- `divider` — optional `ReactNode` rendered between each child (e.g. `<Divider orientation="vertical" />`)
- Polymorphic `as` prop — renders as any HTML element (`div`, `ul`, `ol`, `nav`, `section`, etc.)
- Full `Box` layout prop passthrough (`p`, `px`, `py`, `m`, `w`, `h`, `surface`, `radius`, `shadow`, etc.)
- Semantic OKLCH surface tokens — no hardcoded colors or `dark:` prefixes
- `data-slot` attributes for CSS targeting
- Zero-violation `vitest-axe` accessibility testing

### Design Philosophy

`Stack` is intentionally **not a grid system** — it handles one-dimensional layouts only. For two-dimensional layouts, use `Box` with `display="grid"`. `Stack` is the 80% case: nav bars, form fields, button groups, card bodies, list items, page sections.

---

## 2. Package Architecture & Directory Map

```
packages/components/stack/
├── src/
│   ├── stack.tsx         ← Stack, HStack, VStack components
│   ├── stack.types.ts    ← Full TypeScript interfaces with JSDoc
│   └── index.ts          ← Barrel export (public API only)
├── __tests__/
│   └── stack.test.tsx    ← Vitest + Testing Library + vitest-axe
├── stories/
│   └── stack.stories.tsx ← Storybook stories
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/
└── stack.ts              ← Tailwind Variants tv() recipe

packages/core/styles/src/components/
└── stack.css             ← Standalone BEM CSS rules
```

### Dependency Flow

```
@ideasui/stack → @ideasui/box, @ideasui/theme, @ideasui/utils
@ideasui/react → @ideasui/stack (re-export in master barrel)
```

> **Rule:** `@ideasui/stack` depends on `@ideasui/box` for the polymorphic element and layout prop system. Use `workspace:*` for all internal monorepo dependencies.

---

## 3. Component Architecture

`Stack` is implemented as a thin wrapper over `Box`. It pre-sets `display="flex"` and forwards `direction`, `align`, `justify`, `wrap`, and `gap` as `Box` props. `HStack` and `VStack` are simple re-exports with `direction` pre-bound.

The `divider` prop injects a separator element between each child using `React.Children.toArray` + `Array.flatMap`.

### Slot Map

| Element         | `data-slot`     | Default Element | Notes                       |
| --------------- | --------------- | --------------- | --------------------------- |
| Root            | `stack`         | `<div>`         | Any element via `as` prop   |
| Divider wrapper | `stack-divider` | `<span>`        | Wraps each injected divider |

### Anatomy

```
Stack (flex container)
├── {child 1}
├── [stack-divider]   ← only when `divider` prop is set
├── {child 2}
├── [stack-divider]
└── {child 3}
```

### Component Relationships

```
HStack = <Stack direction="row"  {...props} />
VStack = <Stack direction="column" {...props} />
```

### Usage Patterns

```
Pattern 1 — Vertical stack (default)
  <Stack gap="4">
    <Card />
    <Card />
    <Card />
  </Stack>

Pattern 2 — Horizontal stack
  <HStack gap="3" align="center">
    <Avatar />
    <span>Name</span>
  </HStack>

Pattern 3 — With divider
  <HStack gap="4" divider={<Divider orientation="vertical" />}>
    <span>Home</span>
    <span>About</span>
    <span>Contact</span>
  </HStack>

Pattern 4 — Semantic list
  <Stack as="ul" gap="2">
    <Box as="li">Item 1</Box>
    <Box as="li">Item 2</Box>
  </Stack>

Pattern 5 — Centered column
  <VStack gap="6" align="center" justify="center" minH="screen">
    <Logo />
    <h1>Welcome</h1>
  </VStack>
```

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { Stack, HStack, VStack } from '@ideasui/react';

// Vertical stack (default)
<Stack gap="4">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</Stack>

// Explicit direction
<Stack direction="row" gap="3">
  <div>A</div>
  <div>B</div>
</Stack>

// HStack — horizontal alias
<HStack gap="3" align="center">
  <Avatar />
  <span>Jane Doe</span>
</HStack>

// VStack — vertical alias
<VStack gap="6">
  <h2>Title</h2>
  <p>Body text</p>
</VStack>

// Alignment
<HStack gap="4" align="start">...</HStack>
<HStack gap="4" align="center">...</HStack>
<HStack gap="4" align="end">...</HStack>
<HStack gap="4" align="stretch">...</HStack>
<HStack gap="4" align="baseline">...</HStack>

// Justify
<HStack gap="4" justify="between">
  <span>Left</span>
  <span>Right</span>
</HStack>
<HStack gap="4" justify="center">...</HStack>
<HStack gap="4" justify="evenly">...</HStack>

// Wrap
<HStack gap="3" wrap="wrap">
  {tags.map((t) => <Chip key={t}>{t}</Chip>)}
</HStack>

// Inline flex
<HStack gap="2" isInline>
  <Badge>New</Badge>
  <span>Feature</span>
</HStack>

// With divider
<HStack gap="4" divider={<Divider orientation="vertical" />} align="center">
  <Link href="/">Home</Link>
  <Link href="/about">About</Link>
  <Link href="/blog">Blog</Link>
</HStack>

// Semantic HTML
<Stack as="ul" gap="2">
  <Box as="li" px="4" py="2" surface="muted" radius="md">Item 1</Box>
  <Box as="li" px="4" py="2" surface="muted" radius="md">Item 2</Box>
</Stack>

<HStack as="nav" gap="6" aria-label="Main navigation">
  <Link href="/">Home</Link>
  <Link href="/docs">Docs</Link>
</HStack>

// Box prop passthrough — surface, radius, shadow, padding
<VStack gap="4" p="6" surface="raised" radius="xl" shadow="md">
  <h3>Card title</h3>
  <p>Card body</p>
</VStack>

// Centered full-height layout
<VStack gap="8" align="center" justify="center" minH="screen">
  <Logo />
  <h1>Welcome to IdeasUI</h1>
</VStack>

// Responsive-style wrapping row
<HStack gap="4" wrap="wrap" justify="center">
  {features.map((f) => (
    <VStack key={f.id} gap="2" p="4" surface="raised" radius="lg" w="48">
      <f.Icon />
      <span>{f.title}</span>
    </VStack>
  ))}
</HStack>
```

### TypeScript Definition (`stack.types.ts`)

```tsx
import type { ElementType } from 'react';
import type { BoxProps, BoxSpacing, BoxAlign, BoxJustify, BoxWrap } from '@ideasui/box';

export type StackDirection = 'row' | 'column' | 'row-reverse' | 'column-reverse';

export type StackProps<T extends ElementType = 'div'> = Omit<
  BoxProps<T>,
  'display' | 'direction' | 'align' | 'justify' | 'wrap' | 'gap'
> & {
  /**
   * Flex direction — axis of the stack.
   * @default 'column'
   */
  readonly direction?: StackDirection;

  /**
   * Spacing between children — maps to design-system spacing scale.
   * @default '0'
   */
  readonly gap?: BoxSpacing;

  /**
   * Cross-axis alignment of children.
   * @default 'stretch'
   */
  readonly align?: BoxAlign;

  /**
   * Main-axis distribution of children.
   * @default 'start'
   */
  readonly justify?: BoxJustify;

  /**
   * Flex wrap behavior.
   * @default 'nowrap'
   */
  readonly wrap?: BoxWrap;

  /**
   * When `true`, uses `inline-flex` instead of `flex`.
   * @default false
   */
  readonly isInline?: boolean;

  /**
   * Optional element rendered between each child.
   * Typically a `<Divider>` component.
   * Each divider is wrapped in a `<span data-slot="stack-divider">`.
   */
  readonly divider?: React.ReactNode;
};

/** Horizontal stack — `direction` is pre-set to `'row'`. */
export type HStackProps<T extends ElementType = 'div'> = Omit<StackProps<T>, 'direction'>;

/** Vertical stack — `direction` is pre-set to `'column'`. */
export type VStackProps<T extends ElementType = 'div'> = Omit<StackProps<T>, 'direction'>;
```

---

## 5. Design Tokens & Recipe (`packages/core/theme/src/recipes/stack/stack.ts`)

```tsx
import { tv, type VariantProps } from 'tailwind-variants';

export const stack = tv({
  base: 'flex',

  variants: {
    direction: {
      row: 'flex-row',
      'row-reverse': 'flex-row-reverse',
      column: 'flex-col',
      'column-reverse': 'flex-col-reverse',
    },

    align: {
      start: 'items-start',
      center: 'items-center',
      end: 'items-end',
      stretch: 'items-stretch',
      baseline: 'items-baseline',
    },

    justify: {
      start: 'justify-start',
      center: 'justify-center',
      end: 'justify-end',
      between: 'justify-between',
      around: 'justify-around',
      evenly: 'justify-evenly',
    },

    wrap: {
      wrap: 'flex-wrap',
      nowrap: 'flex-nowrap',
      'wrap-reverse': 'flex-wrap-reverse',
    },

    isInline: {
      true: 'inline-flex',
    },
  },

  defaultVariants: {
    direction: 'column',
    align: 'stretch',
    justify: 'start',
    wrap: 'nowrap',
    isInline: false,
  },
});

export type StackVariants = VariantProps<typeof stack>;
export type StackReturnType = ReturnType<typeof stack>;
```

> **Note on `gap`:** Gap is resolved via the same `sp()` spacing utility from `Box` — `gap="4"` → `"gap-4"`. It is not a `tv()` variant for the same reason as `Box` spacing props (combinatorial explosion).

---

## 6. Component Implementation

### Stack (`stack.tsx`)

```tsx
'use client';

import type { StackProps, HStackProps, VStackProps } from './stack.types';
import type { ElementType, JSX } from 'react';

import { Children, forwardRef, isValidElement } from 'react';
import { stack as stackRecipe } from '@ideasui/theme/recipes';
import { Box } from '@ideasui/box';
import { cn } from '@ideasui/utils';

function injectDividers(children: React.ReactNode, divider: React.ReactNode): React.ReactNode[] {
  const validChildren = Children.toArray(children).filter(isValidElement);
  return validChildren.flatMap((child, index) =>
    index < validChildren.length - 1
      ? [
          child,
          <span
            key={`stack-divider-${index}`}
            data-slot="stack-divider"
            className="flex shrink-0"
            aria-hidden="true"
          >
            {divider}
          </span>,
        ]
      : [child],
  );
}

export const Stack = forwardRef(
  <T extends ElementType = 'div'>(
    {
      direction = 'column',
      gap,
      align = 'stretch',
      justify = 'start',
      wrap = 'nowrap',
      isInline = false,
      divider,
      className,
      children,
      ...properties
    }: StackProps<T>,
    reference: React.Ref<Element>,
  ): JSX.Element => {
    const recipeClass = stackRecipe({ direction, align, justify, wrap, isInline });
    const resolvedChildren = divider ? injectDividers(children, divider) : children;

    return (
      <Box
        ref={reference}
        display={isInline ? 'inline-flex' : 'flex'}
        direction={direction}
        align={align}
        justify={justify}
        wrap={wrap}
        gap={gap}
        className={cn(recipeClass, className)}
        data-slot="stack"
        {...(properties as object)}
      >
        {resolvedChildren}
      </Box>
    );
  },
) as <T extends ElementType = 'div'>(props: StackProps<T>) => JSX.Element;

(Stack as { displayName?: string }).displayName = 'IdeasUI.Stack';

// ── HStack ───────────────────────────────────────────────────────

export const HStack = forwardRef(
  <T extends ElementType = 'div'>(
    { align = 'center', ...properties }: HStackProps<T>,
    reference: React.Ref<Element>,
  ): JSX.Element => (
    <Stack ref={reference} direction="row" align={align} {...(properties as object)} />
  ),
) as <T extends ElementType = 'div'>(props: HStackProps<T>) => JSX.Element;

(HStack as { displayName?: string }).displayName = 'IdeasUI.HStack';

// ── VStack ───────────────────────────────────────────────────────

export const VStack = forwardRef(
  <T extends ElementType = 'div'>(
    { align = 'stretch', ...properties }: VStackProps<T>,
    reference: React.Ref<Element>,
  ): JSX.Element => (
    <Stack ref={reference} direction="column" align={align} {...(properties as object)} />
  ),
) as <T extends ElementType = 'div'>(props: VStackProps<T>) => JSX.Element;

(VStack as { displayName?: string }).displayName = 'IdeasUI.VStack';
```

### Barrel Export (`index.ts`)

```tsx
export { Stack, HStack, VStack } from './stack';

export type { StackProps, HStackProps, VStackProps, StackDirection } from './stack.types';
```

---

## 7. Standalone BEM CSS Specification (`packages/core/theme/src/recipes/stack/stack.css`)

```css
/* ─── Stack root ──────────────────────────────────────────────── */
.ideasui-stack {
  display: flex;
}

.ideasui-stack--inline {
  display: inline-flex;
}

/* ─── Direction ───────────────────────────────────────────────── */
.ideasui-stack--row {
  flex-direction: row;
}
.ideasui-stack--row-reverse {
  flex-direction: row-reverse;
}
.ideasui-stack--column {
  flex-direction: column;
}
.ideasui-stack--column-reverse {
  flex-direction: column-reverse;
}

/* ─── Align items ─────────────────────────────────────────────── */
.ideasui-stack--align-start {
  align-items: flex-start;
}
.ideasui-stack--align-center {
  align-items: center;
}
.ideasui-stack--align-end {
  align-items: flex-end;
}
.ideasui-stack--align-stretch {
  align-items: stretch;
}
.ideasui-stack--align-baseline {
  align-items: baseline;
}

/* ─── Justify content ─────────────────────────────────────────── */
.ideasui-stack--justify-start {
  justify-content: flex-start;
}
.ideasui-stack--justify-center {
  justify-content: center;
}
.ideasui-stack--justify-end {
  justify-content: flex-end;
}
.ideasui-stack--justify-between {
  justify-content: space-between;
}
.ideasui-stack--justify-around {
  justify-content: space-around;
}
.ideasui-stack--justify-evenly {
  justify-content: space-evenly;
}

/* ─── Wrap ────────────────────────────────────────────────────── */
.ideasui-stack--wrap {
  flex-wrap: wrap;
}
.ideasui-stack--nowrap {
  flex-wrap: nowrap;
}
.ideasui-stack--wrap-reverse {
  flex-wrap: wrap-reverse;
}

/* ─── Divider wrapper ─────────────────────────────────────────── */
.ideasui-stack__divider {
  display: flex;
  flex-shrink: 0;
}

/* Divider orientation in row stack — vertical line */
.ideasui-stack--row > .ideasui-stack__divider {
  align-self: stretch;
}

/* Divider orientation in column stack — horizontal line */
.ideasui-stack--column > .ideasui-stack__divider {
  width: 100%;
}
```

---

## 8. All Variants Reference

### Direction

| `direction`              | CSS                              | Alias    |
| ------------------------ | -------------------------------- | -------- |
| `column` (Stack default) | `flex-direction: column`         | `VStack` |
| `row`                    | `flex-direction: row`            | `HStack` |
| `row-reverse`            | `flex-direction: row-reverse`    | —        |
| `column-reverse`         | `flex-direction: column-reverse` | —        |

### Align (cross-axis)

| `align`    | CSS                       | Stack default | HStack default | VStack default |
| ---------- | ------------------------- | ------------- | -------------- | -------------- |
| `stretch`  | `align-items: stretch`    | ✓             | —              | ✓              |
| `center`   | `align-items: center`     | —             | ✓              | —              |
| `start`    | `align-items: flex-start` | —             | —              | —              |
| `end`      | `align-items: flex-end`   | —             | —              | —              |
| `baseline` | `align-items: baseline`   | —             | —              | —              |

> `HStack` defaults `align` to `center` — the most common horizontal stack use case (icon + label, avatar + name). `VStack` and `Stack` default to `stretch`.

### Justify (main-axis)

| `justify`         | CSS                              | Use case                             |
| ----------------- | -------------------------------- | ------------------------------------ |
| `start` (default) | `justify-content: flex-start`    | Left-aligned / top-aligned items     |
| `center`          | `justify-content: center`        | Centered items                       |
| `end`             | `justify-content: flex-end`      | Right-aligned / bottom-aligned items |
| `between`         | `justify-content: space-between` | Space between — nav bars, toolbars   |
| `around`          | `justify-content: space-around`  | Equal space around each item         |
| `evenly`          | `justify-content: space-evenly`  | Equal space between and around       |

### Wrap

| `wrap`             | CSS                       | Use case                           |
| ------------------ | ------------------------- | ---------------------------------- |
| `nowrap` (default) | `flex-wrap: nowrap`       | Single-line stacks                 |
| `wrap`             | `flex-wrap: wrap`         | Tag clouds, responsive chip groups |
| `wrap-reverse`     | `flex-wrap: wrap-reverse` | Reversed wrapping                  |

### Gap

Maps directly to Tailwind spacing scale via `sp()` utility. Same values as `Box` spacing props:
`'0'`, `'px'`, `'0.5'`, `'1'`, `'1.5'`, `'2'`, `'2.5'`, `'3'`, `'3.5'`, `'4'`, `'5'`, `'6'`, `'7'`, `'8'`, `'9'`, `'10'`, `'11'`, `'12'`, `'14'`, `'16'`, `'20'`, `'24'`, `'28'`, `'32'`, `'36'`, `'40'`, `'44'`, `'48'`, `'52'`, `'56'`, `'60'`, `'64'`, `'72'`, `'80'`, `'96'`

---

## 9. Behavior Rules

| Behavior                  | Rule                                                                                                                                    |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Default element           | `<div>` — changed via `as` prop                                                                                                         |
| `Stack` default direction | `column`                                                                                                                                |
| `HStack` direction        | Always `row` — `direction` prop is omitted from `HStackProps`                                                                           |
| `VStack` direction        | Always `column` — `direction` prop is omitted from `VStackProps`                                                                        |
| `HStack` default `align`  | `center` — most common horizontal use case                                                                                              |
| `VStack` default `align`  | `stretch` — fills container width by default                                                                                            |
| `isInline=true`           | Switches root to `inline-flex` — useful for inline badge/icon groups                                                                    |
| `divider` prop            | `React.Children.toArray` + `filter(isValidElement)` — null/undefined/false children are excluded before dividers are injected           |
| Divider count             | Always `children.length - 1` dividers — never before first or after last child                                                          |
| Divider `aria-hidden`     | Divider wrapper `<span>` always has `aria-hidden="true"` — purely visual                                                                |
| `gap` with `divider`      | Both can coexist — `gap` adds space around the divider wrapper too. Set `gap="0"` and use divider padding/margin for precise control    |
| `Box` prop passthrough    | All `Box` props (`p`, `px`, `surface`, `radius`, `shadow`, `w`, `h`, `overflow`, `position`, etc.) pass through to the underlying `Box` |
| `className`               | Merged last — consumer Tailwind utilities override recipe classes                                                                       |
| `data-slot`               | `stack` on root, `stack-divider` on each injected divider wrapper                                                                       |
| `displayName`             | `IdeasUI.Stack`, `IdeasUI.HStack`, `IdeasUI.VStack`                                                                                     |

---

## 10. Stack vs Box — Decision Guide

| Concern                     | `Stack` / `HStack` / `VStack` | `Box` with flex props                                   |
| --------------------------- | ----------------------------- | ------------------------------------------------------- |
| **One-dimensional layout**  | Yes — primary use case        | Yes — more verbose                                      |
| **Two-dimensional layout**  | No — use `Box display="grid"` | Yes — `display="grid"`                                  |
| **Divider injection**       | Yes — `divider` prop          | No — manual                                             |
| **Axis aliases**            | Yes — `HStack`, `VStack`      | No                                                      |
| **Verbosity**               | Low — `<HStack gap="4">`      | Higher — `<Box display="flex" direction="row" gap="4">` |
| **Full layout prop system** | Yes — via Box passthrough     | Yes — native                                            |
| **When to use**             | Any flex layout               | When you need grid, or non-flex display                 |

> **Rule:** Use `Stack` / `HStack` / `VStack` for all flex layouts. Use `Box` directly only when you need `display="grid"`, `display="none"`, `display="inline-block"`, or other non-flex display values.

---

## 11. Accessibility Requirements (WCAG 2.1 AA)

- **No ARIA role by default**: `Stack` renders a `<div>` with no implicit role. When used as a landmark, pass the correct `as` prop: `as="nav"`, `as="ul"`, `as="section"`, etc.
- **`as="ul"` / `as="ol"`**: When rendering a list, use `as="ul"` or `as="ol"` and wrap each child in `<Box as="li">`. This gives the correct list semantics to screen readers.
- **`as="nav"` with `aria-label`**: When using `HStack as="nav"` for navigation, always add `aria-label` to distinguish multiple nav landmarks on the page.
- **Divider `aria-hidden`**: The injected divider wrapper `<span>` always has `aria-hidden="true"`. The `Divider` component inside it handles its own `role="separator"` or `role="none"` semantics.
- **`isInline`**: Switching to `inline-flex` has no accessibility impact — it only affects layout flow.
- **Focus order**: `Stack` does not reorder DOM elements — children render in source order. `direction="row-reverse"` or `direction="column-reverse"` creates a mismatch between visual order and DOM/focus order. Avoid these for interactive content (WCAG 1.3.2 Meaningful Sequence, 2.4.3 Focus Order).
- **`prefers-reduced-motion`**: `Stack` has no transitions. Any animations on children should respect the global reduced-motion rule.
- **A11y Tests (`vitest-axe`)**:

```tsx
import { render } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Stack, HStack, VStack } from '../src';

it('VStack has zero a11y violations', async () => {
  const { container } = render(
    <VStack gap="4">
      <p>Item 1</p>
      <p>Item 2</p>
    </VStack>,
  );
  expect(await axe(container)).toHaveNoViolations();
});

it('HStack has zero a11y violations', async () => {
  const { container } = render(
    <HStack gap="3">
      <span>A</span>
      <span>B</span>
    </HStack>,
  );
  expect(await axe(container)).toHaveNoViolations();
});

it('Stack as nav with aria-label has zero a11y violations', async () => {
  const { container } = render(
    <HStack as="nav" gap="6" aria-label="Main navigation">
      <a href="/">Home</a>
      <a href="/about">About</a>
    </HStack>,
  );
  expect(await axe(container)).toHaveNoViolations();
});

it('Stack as ul with li children has zero a11y violations', async () => {
  const { container } = render(
    <Stack as="ul" gap="2">
      <li>Item 1</li>
      <li>Item 2</li>
    </Stack>,
  );
  expect(await axe(container)).toHaveNoViolations();
});

it('Stack with divider has zero a11y violations', async () => {
  const { container } = render(
    <HStack gap="4" divider={<span role="separator" aria-orientation="vertical" />}>
      <span>A</span>
      <span>B</span>
      <span>C</span>
    </HStack>,
  );
  expect(await axe(container)).toHaveNoViolations();
});
```

---

## 12. Storybook Stories (`stack.stories.tsx`)

```tsx
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@ideasui/box';
import { Stack, HStack, VStack } from '../src';

const meta: Meta<typeof Stack> = {
  title: 'Primitives/Stack',
  component: Stack,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Stack>;

const Item = ({ children }: { children: React.ReactNode }) => (
  <Box
    surface="raised"
    shadow="sm"
    radius="md"
    p="4"
    display="flex"
    align="center"
    justify="center"
    className="text-content-primary min-w-12 text-sm font-medium"
  >
    {children}
  </Box>
);

// ── VStack (default) ─────────────────────────────────────────────
export const Vertical: Story = {
  render: () => (
    <VStack gap="4" w="48">
      <Item>Item 1</Item>
      <Item>Item 2</Item>
      <Item>Item 3</Item>
    </VStack>
  ),
};

// ── HStack ───────────────────────────────────────────────────────
export const Horizontal: Story = {
  render: () => (
    <HStack gap="4">
      <Item>A</Item>
      <Item>B</Item>
      <Item>C</Item>
    </HStack>
  ),
};

// ── All Gap Values ───────────────────────────────────────────────
export const GapScale: Story = {
  render: () => (
    <VStack gap="8">
      {(['1', '2', '4', '6', '8', '12'] as const).map((gap) => (
        <Box key={gap}>
          <p className="text-content-secondary mb-2 text-xs">gap="{gap}"</p>
          <HStack gap={gap}>
            <Item>A</Item>
            <Item>B</Item>
            <Item>C</Item>
          </HStack>
        </Box>
      ))}
    </VStack>
  ),
};

// ── Align ────────────────────────────────────────────────────────
export const Align: Story = {
  render: () => (
    <VStack gap="8">
      {(['start', 'center', 'end', 'stretch', 'baseline'] as const).map((align) => (
        <Box key={align}>
          <p className="text-content-secondary mb-2 text-xs">align="{align}"</p>
          <HStack gap="4" align={align} surface="muted" p="3" radius="md" h="20">
            <Item>Short</Item>
            <Box
              surface="raised"
              shadow="sm"
              radius="md"
              p="4"
              className="text-content-primary text-sm"
            >
              Taller
              <br />
              item
            </Box>
            <Item>Short</Item>
          </HStack>
        </Box>
      ))}
    </VStack>
  ),
};

// ── Justify ──────────────────────────────────────────────────────
export const Justify: Story = {
  render: () => (
    <VStack gap="6">
      {(['start', 'center', 'end', 'between', 'around', 'evenly'] as const).map((justify) => (
        <Box key={justify}>
          <p className="text-content-secondary mb-2 text-xs">justify="{justify}"</p>
          <HStack gap="4" justify={justify} surface="muted" p="3" radius="md">
            <Item>A</Item>
            <Item>B</Item>
            <Item>C</Item>
          </HStack>
        </Box>
      ))}
    </VStack>
  ),
};

// ── Wrap ─────────────────────────────────────────────────────────
export const Wrap: Story = {
  render: () => (
    <Box maxW="xs">
      <p className="text-content-secondary mb-2 text-xs">wrap="wrap" — overflows to next line</p>
      <HStack gap="3" wrap="wrap">
        {['React', 'TypeScript', 'Tailwind', 'Vitest', 'Storybook', 'OKLCH', 'IdeasUI'].map(
          (tag) => (
            <Box key={tag} surface="raised" shadow="sm" radius="full" px="3" py="1">
              <span className="text-content-primary text-xs">{tag}</span>
            </Box>
          ),
        )}
      </HStack>
    </Box>
  ),
};

// ── With Divider (horizontal) ────────────────────────────────────
export const WithDividerHorizontal: Story = {
  render: () => {
    const VerticalLine = () => <Box w="px" h="4" surface="muted" className="bg-border-default" />;
    return (
      <HStack gap="4" align="center" divider={<VerticalLine />}>
        <span className="text-content-primary text-sm">Home</span>
        <span className="text-content-primary text-sm">About</span>
        <span className="text-content-primary text-sm">Blog</span>
        <span className="text-content-primary text-sm">Contact</span>
      </HStack>
    );
  },
};

// ── With Divider (vertical) ──────────────────────────────────────
export const WithDividerVertical: Story = {
  render: () => {
    const HorizontalLine = () => <Box w="full" h="px" className="bg-border-default" />;
    return (
      <VStack gap="4" w="64" divider={<HorizontalLine />}>
        <Box px="2" py="1">
          <span className="text-content-primary text-sm">Section A</span>
        </Box>
        <Box px="2" py="1">
          <span className="text-content-primary text-sm">Section B</span>
        </Box>
        <Box px="2" py="1">
          <span className="text-content-primary text-sm">Section C</span>
        </Box>
      </VStack>
    );
  },
};

// ── Inline ───────────────────────────────────────────────────────
export const Inline: Story = {
  render: () => (
    <p className="text-content-primary text-sm">
      Status:{' '}
      <HStack isInline gap="1" align="center">
        <Box w="2" h="2" radius="full" className="bg-success" />
        <span>Active</span>
      </HStack>
    </p>
  ),
};

// ── Semantic List ────────────────────────────────────────────────
export const SemanticList: Story = {
  render: () => (
    <Stack as="ul" gap="2" className="m-0 list-none p-0">
      {['Dashboard', 'Settings', 'Billing', 'Team', 'Sign out'].map((item) => (
        <Box
          as="li"
          key={item}
          px="4"
          py="2.5"
          radius="md"
          surface="muted"
          className="text-content-primary hover:bg-surface-subtle cursor-pointer text-sm"
        >
          {item}
        </Box>
      ))}
    </Stack>
  ),
};

// ── Nav Bar Pattern ──────────────────────────────────────────────
export const NavBar: Story = {
  render: () => (
    <HStack as="header" justify="between" align="center" px="6" py="4" surface="raised" shadow="sm">
      <span className="text-content-primary text-base font-bold">IdeasUI</span>
      <HStack as="nav" gap="6" aria-label="Main navigation">
        {['Docs', 'Components', 'Blog', 'GitHub'].map((item) => (
          <a
            key={item}
            href="#"
            className="text-content-secondary hover:text-content-primary text-sm"
          >
            {item}
          </a>
        ))}
      </HStack>
      <HStack gap="3">
        <Box
          as="button"
          px="4"
          py="2"
          radius="md"
          border
          borderColor="default"
          className="text-content-primary cursor-pointer text-sm"
        >
          Sign in
        </Box>
        <Box
          as="button"
          px="4"
          py="2"
          radius="md"
          surface="raised"
          shadow="sm"
          className="text-primary cursor-pointer text-sm font-medium"
        >
          Get started
        </Box>
      </HStack>
    </HStack>
  ),
};

// ── Form Fields Pattern ──────────────────────────────────────────
export const FormFields: Story = {
  render: () => (
    <VStack gap="5" maxW="sm">
      <VStack gap="1.5">
        <label className="text-content-primary text-sm font-medium">Full name</label>
        <Box
          as="input"
          w="full"
          px="3"
          py="2"
          radius="md"
          border
          borderColor="default"
          surface="default"
          className="text-content-primary focus:border-primary text-sm outline-none"
        />
      </VStack>
      <VStack gap="1.5">
        <label className="text-content-primary text-sm font-medium">Email</label>
        <Box
          as="input"
          w="full"
          px="3"
          py="2"
          radius="md"
          border
          borderColor="default"
          surface="default"
          className="text-content-primary focus:border-primary text-sm outline-none"
        />
      </VStack>
      <HStack gap="3" justify="end">
        <Box
          as="button"
          px="4"
          py="2"
          radius="md"
          border
          borderColor="default"
          className="text-content-primary cursor-pointer text-sm"
        >
          Cancel
        </Box>
        <Box
          as="button"
          px="4"
          py="2"
          radius="md"
          className="bg-primary cursor-pointer text-sm font-medium text-white"
        >
          Save
        </Box>
      </HStack>
    </VStack>
  ),
};

// ── Centered Hero ────────────────────────────────────────────────
export const CenteredHero: Story = {
  render: () => (
    <VStack gap="6" align="center" justify="center" minH="64" p="8" surface="muted" radius="2xl">
      <Box
        w="12"
        h="12"
        radius="xl"
        surface="raised"
        shadow="md"
        display="flex"
        align="center"
        justify="center"
      >
        <span className="text-xl">✦</span>
      </Box>
      <VStack gap="2" align="center">
        <h2 className="text-content-primary text-xl font-bold">Welcome to IdeasUI</h2>
        <p className="text-content-secondary max-w-xs text-center text-sm">
          A fully accessible, theme-aware component library built on OKLCH tokens.
        </p>
      </VStack>
      <HStack gap="3">
        <Box
          as="button"
          px="5"
          py="2.5"
          radius="lg"
          className="bg-primary cursor-pointer text-sm font-medium text-white"
        >
          Get started
        </Box>
        <Box
          as="button"
          px="5"
          py="2.5"
          radius="lg"
          border
          borderColor="default"
          className="text-content-primary cursor-pointer text-sm font-medium"
        >
          Learn more
        </Box>
      </HStack>
    </VStack>
  ),
};

// ── Playground ──────────────────────────────────────────────────
export const Playground: Story = {
  args: {
    direction: 'column',
    gap: '4',
    align: 'stretch',
    justify: 'start',
    wrap: 'nowrap',
    isInline: false,
  },
  render: (args) => (
    <Stack {...args}>
      <Item>Item 1</Item>
      <Item>Item 2</Item>
      <Item>Item 3</Item>
    </Stack>
  ),
};
```

---

## 13. Stack Composition Patterns

### Sidebar Layout

```tsx
<HStack minH="screen" align="stretch" gap="0">
  <VStack as="aside" w="64" surface="muted" p="4" gap="1">
    {navItems.map((item) => (
      <Box
        key={item.href}
        as="a"
        href={item.href}
        px="3"
        py="2"
        radius="md"
        className="text-content-secondary hover:bg-surface-subtle hover:text-content-primary text-sm"
      >
        {item.label}
      </Box>
    ))}
  </VStack>
  <VStack as="main" className="flex-1" p="8" gap="6">
    {/* Page content */}
  </VStack>
</HStack>
```

### Avatar + Name Row

```tsx
<HStack gap="3" align="center">
  <Avatar src="/user.jpg" name="Jane Doe" size="md" />
  <VStack gap="0.5">
    <span className="text-content-primary text-sm font-semibold">Jane Doe</span>
    <span className="text-content-secondary text-xs">Product Designer</span>
  </VStack>
</HStack>
```

### Button Group

```tsx
<HStack gap="2">
  <Button variant="outline" color="neutral">
    Cancel
  </Button>
  <Button variant="solid" color="primary">
    Save changes
  </Button>
</HStack>
```

### Breadcrumb

```tsx
<HStack as="nav" gap="1" align="center" aria-label="Breadcrumb">
  {crumbs.map((crumb, i) => (
    <HStack key={crumb.href} gap="1" align="center">
      {i > 0 && (
        <span aria-hidden="true" className="text-content-tertiary">
          /
        </span>
      )}
      {i < crumbs.length - 1 ? (
        <Link href={crumb.href} color="neutral" variant="default">
          {crumb.label}
        </Link>
      ) : (
        <span aria-current="page" className="text-content-primary font-medium">
          {crumb.label}
        </span>
      )}
    </HStack>
  ))}
</HStack>
```

### Stat Cards Row

```tsx
<HStack gap="4" wrap="wrap">
  {stats.map((stat) => (
    <VStack
      key={stat.label}
      gap="1"
      p="5"
      surface="raised"
      radius="xl"
      shadow="sm"
      className="min-w-36 flex-1"
    >
      <span className="text-content-secondary text-xs tracking-wide uppercase">{stat.label}</span>
      <span className="text-content-primary text-2xl font-bold">{stat.value}</span>
      <span className="text-success text-xs">{stat.change}</span>
    </VStack>
  ))}
</HStack>
```

---

## 14. Definition of Done Checklist

- [ ] Package created at `packages/components/stack/`
- [ ] Recipe created at `packages/core/theme/src/recipes/stack/stack.ts`
- [ ] Standalone BEM CSS created at `packages/core/theme/src/recipes/stack/stack.css`
- [ ] `index.ts` barrel exports `Stack`, `HStack`, `VStack`, and all public types
- [ ] Exported through `@ideasui/react` master barrel
- [ ] `Stack` defaults to `direction="column"`
- [ ] `HStack` pre-sets `direction="row"` and `align="center"` — `direction` prop removed from type
- [ ] `VStack` pre-sets `direction="column"` and `align="stretch"` — `direction` prop removed from type
- [ ] All 4 `direction` values implemented and verified
- [ ] All 5 `align` values implemented and verified
- [ ] All 6 `justify` values implemented and verified
- [ ] All 3 `wrap` values implemented and verified
- [ ] `gap` prop resolves to correct Tailwind gap class via `sp()` utility
- [ ] `isInline=true` switches to `inline-flex`
- [ ] `divider` prop injects divider between each valid child — not before first or after last
- [ ] `divider` wrapper `<span>` has `aria-hidden="true"` and `data-slot="stack-divider"`
- [ ] Null / undefined / false children excluded before divider injection
- [ ] All `Box` layout props pass through correctly (`p`, `px`, `surface`, `radius`, `shadow`, `w`, `h`, `overflow`, `position`, `border`, etc.)
- [ ] Polymorphic `as` prop works — `as="ul"`, `as="nav"`, `as="section"`, etc.
- [ ] `direction="row-reverse"` / `direction="column-reverse"` documented as problematic for focus order with interactive children
- [ ] `displayName` set on all three components (`IdeasUI.Stack`, `IdeasUI.HStack`, `IdeasUI.VStack`)
- [ ] `data-slot="stack"` on root, `data-slot="stack-divider"` on divider wrappers
- [ ] All semantic OKLCH tokens used — no hardcoded colors or `dark:` prefixes
- [ ] `vitest-axe` passes with 0 violations (VStack, HStack, nav with aria-label, ul with li, with divider)
- [ ] Storybook stories created (`Vertical`, `Horizontal`, `GapScale`, `Align`, `Justify`, `Wrap`, `WithDividerHorizontal`, `WithDividerVertical`, `Inline`, `SemanticList`, `NavBar`, `FormFields`, `CenteredHero`, `Playground`)
- [ ] Composition patterns documented (Sidebar Layout, Avatar+Name, Button Group, Breadcrumb, Stat Cards)
- [ ] Documentation page created at `apps/docs/content/react/components/(layout)/stack.mdx`
- [ ] Monorepo `pnpm typecheck` and `pnpm lint` pass cleanly
