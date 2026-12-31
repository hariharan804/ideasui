# Breadcrumb Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `Breadcrumb` + `BreadcrumbItem` + `BreadcrumbSeparator` + `BreadcrumbEllipsis` (Compound)
- **Package:** `@ideasui/breadcrumb`
- **Directory:** `packages/components/breadcrumb/`
- **Primary Exports:** `Breadcrumb`, `BreadcrumbItem`, `BreadcrumbSeparator`, `BreadcrumbEllipsis` (plus dot-notation `Breadcrumb.Item`, `Breadcrumb.Separator`, `Breadcrumb.Ellipsis`)
- **Category:** Navigation
- **Recipe Location:** `packages/core/theme/src/recipes/breadcrumb/breadcrumb.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/breadcrumb/breadcrumb.css`

### Purpose

`Breadcrumb` displays the user's current location within a hierarchical navigation structure and lets them jump directly to any parent page. It renders semantic `<nav aria-label="Breadcrumb"><ol>` markup, automatically marks the active leaf with `aria-current="page"`, integrates with `@ideasui/link` for router compatibility, and supports collapsible overflow via `maxItems`.

Key Features:

- **Compound + Shorthand exports** — `<Breadcrumb.Item>` or `<BreadcrumbItem>`, `<Breadcrumb.Separator>` or `<BreadcrumbSeparator>`, `<Breadcrumb.Ellipsis>` or `<BreadcrumbEllipsis>`
- **Semantic SEO markup** — `<nav aria-label="Breadcrumb"><ol><li>` with `aria-current="page"` on the current item
- **Customizable separator** — default `/` chevron, string (`>`), or any `ReactNode` icon
- **Visual variants** — `default`, `solid`, `bordered`
- **Size scale** — `sm`, `md`, `lg`
- **Leading icons** — optional `startContent` on items (e.g. Home icon)
- **Truncation / Collapse** — `maxItems`, `itemsBeforeCollapse`, `itemsAfterCollapse` with ellipsis indicator
- **Router integration** — uses `@ideasui/link` `as` render prop for Next.js / React Router
- **Real IdeasUI OKLCH tokens** — `text-content-secondary`, `text-content-primary`, `bg-surface-muted`, `border-border-base`
- **`'use client'` SSR-safe entrypoint**
- **Zero-violation `vitest-axe` accessibility testing**

---

## 2. Package Architecture & Directory Map

```
packages/components/breadcrumb/
├── src/
│   ├── breadcrumb.tsx            ← Root Breadcrumb + compound dot-notation attachments
│   ├── breadcrumb-item.tsx       ← BreadcrumbItem (li + Link or current span)
│   ├── breadcrumb-separator.tsx  ← BreadcrumbSeparator (aria-hidden)
│   ├── breadcrumb-ellipsis.tsx   ← BreadcrumbEllipsis (collapsed overflow marker)
│   ├── breadcrumb-context.ts     ← BreadcrumbContext + hooks
│   ├── breadcrumb.types.ts       ← Full TypeScript interfaces with JSDoc
│   └── index.ts                  ← 'use client' barrel export
├── __tests__/
│   └── breadcrumb.test.tsx       ← Vitest + RTL + vitest-axe
├── stories/
│   └── breadcrumb.stories.tsx    ← Storybook stories
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/breadcrumb/
├── breadcrumb.ts                 ← Tailwind Variants tv() slot recipe
├── breadcrumb.css                ← @layer components standalone BEM CSS
└── index.ts                      ← Recipe barrel export
```

### Dependency Flow

```
@ideasui/breadcrumb → @ideasui/link, @ideasui/theme, @ideasui/utils
@ideasui/react      → @ideasui/breadcrumb (re-export in master barrel)
```

---

## 3. Component Architecture

### Slot Map

| Sub-Component         | `data-slot`            | Default Element | Notes                                    |
| --------------------- | ---------------------- | --------------- | ---------------------------------------- |
| `Breadcrumb`          | `breadcrumb`           | `<nav>`         | Has `aria-label="Breadcrumb"` by default |
| List wrapper          | `breadcrumb-list`      | `<ol>`          | Flex horizontal ordered list             |
| `BreadcrumbItem`      | `breadcrumb-item`      | `<li>`          | Contains `Link` or current page `<span>` |
| `BreadcrumbSeparator` | `breadcrumb-separator` | `<span>`        | Always `aria-hidden="true"`              |
| `BreadcrumbEllipsis`  | `breadcrumb-ellipsis`  | `<span>`        | Collapsed items indicator                |

### Anatomy

```
<nav data-slot="breadcrumb" aria-label="Breadcrumb">
  <ol data-slot="breadcrumb-list">
    <li data-slot="breadcrumb-item"><a href="/">Home</a></li>
    <span data-slot="breadcrumb-separator" aria-hidden="true">/</span>
    <li data-slot="breadcrumb-item"><a href="/docs">Docs</a></li>
    <span data-slot="breadcrumb-separator" aria-hidden="true">/</span>
    <li data-slot="breadcrumb-item"><span aria-current="page">Breadcrumb</span></li>
  </ol>
</nav>
```

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { Breadcrumb, BreadcrumbItem } from '@ideasui/react';
import { ChevronRight, Home } from 'lucide-react';

// Compound dot notation (recommended)
<Breadcrumb>
  <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
  <Breadcrumb.Item href="/components">Components</Breadcrumb.Item>
  <Breadcrumb.Item isCurrent>Breadcrumb</Breadcrumb.Item>
</Breadcrumb>

// Custom separator + leading icon
<Breadcrumb separator={<ChevronRight className="size-3.5" />} variant="bordered">
  <BreadcrumbItem href="/" startContent={<Home className="size-3.5" />}>
    Home
  </BreadcrumbItem>
  <BreadcrumbItem href="/docs">Docs</BreadcrumbItem>
  <BreadcrumbItem isCurrent>Breadcrumb</BreadcrumbItem>
</Breadcrumb>

// Collapsed long path
<Breadcrumb maxItems={4} itemsBeforeCollapse={1} itemsAfterCollapse={2}>
  <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
  <Breadcrumb.Item href="/a">Category</Breadcrumb.Item>
  <Breadcrumb.Item href="/b">Subcategory</Breadcrumb.Item>
  <Breadcrumb.Item href="/c">Group</Breadcrumb.Item>
  <Breadcrumb.Item isCurrent>Current Page</Breadcrumb.Item>
</Breadcrumb>
```

### TypeScript Definition (`breadcrumb.types.ts`)

```tsx
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { LinkRenderProps } from '@ideasui/link';

export type BreadcrumbVariant = 'default' | 'solid' | 'bordered';
export type BreadcrumbSize = 'sm' | 'md' | 'lg';

export interface BreadcrumbClassNames {
  readonly base?: string;
  readonly list?: string;
  readonly item?: string;
  readonly separator?: string;
  readonly ellipsis?: string;
}

export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {
  /** Visual variant. @default 'default' */
  readonly variant?: BreadcrumbVariant;
  /** Size scale. @default 'md' */
  readonly size?: BreadcrumbSize;
  /** Custom separator rendered between items. @default '/' */
  readonly separator?: ReactNode;
  /** Maximum visible items before collapsing middle items with an ellipsis. */
  readonly maxItems?: number;
  /** Number of leading items kept visible when collapsed. @default 1 */
  readonly itemsBeforeCollapse?: number;
  /** Number of trailing items kept visible when collapsed. @default 2 */
  readonly itemsAfterCollapse?: number;
  /** Disables navigation on all items. @default false */
  readonly isDisabled?: boolean;
  /** Slot class name overrides. */
  readonly classNames?: BreadcrumbClassNames;
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly children?: ReactNode;
}

export interface BreadcrumbItemProps extends HTMLAttributes<HTMLLIElement> {
  /** Destination URL for parent items. */
  readonly href?: string;
  /** Router render prop forwarded to `@ideasui/link`. */
  readonly as?: (props: LinkRenderProps) => React.ReactElement;
  /** Marks the item as the current active page (`aria-current="page"`). @default false */
  readonly isCurrent?: boolean;
  /** Disables this specific item. @default false */
  readonly isDisabled?: boolean;
  /** Optional leading icon or element. */
  readonly startContent?: ReactNode;
  /** Optional trailing icon or element. */
  readonly endContent?: ReactNode;
  readonly className?: string;
  readonly children?: ReactNode;
}
```

### API Reference Table (`apps/docs/lib/docs/components-props.ts`)

| Component        | Prop                  | Type                                       | Default     | Description                        |
| ---------------- | --------------------- | ------------------------------------------ | ----------- | ---------------------------------- |
| `Breadcrumb`     | `variant`             | `'default' \| 'solid' \| 'bordered'`       | `'default'` | Visual style variant               |
| `Breadcrumb`     | `size`                | `'sm' \| 'md' \| 'lg'`                     | `'md'`      | Typography and spacing scale       |
| `Breadcrumb`     | `separator`           | `ReactNode`                                | `'/'`       | Custom separator between items     |
| `Breadcrumb`     | `maxItems`            | `number`                                   | `undefined` | Collapse threshold                 |
| `Breadcrumb`     | `itemsBeforeCollapse` | `number`                                   | `1`         | Leading items kept when collapsed  |
| `Breadcrumb`     | `itemsAfterCollapse`  | `number`                                   | `2`         | Trailing items kept when collapsed |
| `Breadcrumb`     | `isDisabled`          | `boolean`                                  | `false`     | Disables all links                 |
| `BreadcrumbItem` | `href`                | `string`                                   | `undefined` | Parent item URL                    |
| `BreadcrumbItem` | `as`                  | `(props: LinkRenderProps) => ReactElement` | `undefined` | Framework router render prop       |
| `BreadcrumbItem` | `isCurrent`           | `boolean`                                  | `false`     | Sets `aria-current="page"`         |
| `BreadcrumbItem` | `startContent`        | `ReactNode`                                | `undefined` | Leading icon/element               |
| `BreadcrumbItem` | `endContent`          | `ReactNode`                                | `undefined` | Trailing icon/element              |

---

## 5. Design Tokens & Recipe (`packages/core/theme/src/recipes/breadcrumb/breadcrumb.ts`)

```tsx
import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

export const breadcrumb = tv({
  slots: {
    base: 'ideasui-breadcrumb inline-flex',
    list: 'ideasui-breadcrumb__list flex flex-wrap items-center gap-1.5',
    item: 'ideasui-breadcrumb__item text-content-secondary inline-flex items-center gap-1.5',
    separator:
      'ideasui-breadcrumb__separator text-content-muted inline-flex shrink-0 items-center select-none',
    ellipsis: 'ideasui-breadcrumb__ellipsis text-content-muted inline-flex items-center px-1',
  },

  variants: {
    variant: {
      default: {
        base: 'ideasui-breadcrumb--default',
      },
      solid: {
        base: 'ideasui-breadcrumb--solid bg-surface-muted rounded-lg px-3 py-1.5',
      },
      bordered: {
        base: 'ideasui-breadcrumb--bordered border-border-base bg-surface rounded-lg border px-3 py-1.5',
      },
    },

    size: {
      sm: { list: 'text-xs' },
      md: { list: 'text-sm' },
      lg: { list: 'text-base' },
    },

    isCurrent: {
      true: { item: 'text-content-primary font-medium' },
    },
  },

  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
});

export type BreadcrumbVariants = VariantProps<typeof breadcrumb>;
export type BreadcrumbSlots = keyof ReturnType<typeof breadcrumb>;
export type BreadcrumbReturnType = ReturnType<typeof breadcrumb>;
```

---

## 6. Standalone BEM CSS (`packages/core/theme/src/recipes/breadcrumb/breadcrumb.css`)

```css
@layer components {
  .ideasui-breadcrumb {
    @apply inline-flex;
  }

  .ideasui-breadcrumb--solid {
    @apply bg-surface-muted rounded-lg px-3 py-1.5;
  }

  .ideasui-breadcrumb--bordered {
    @apply border-border-base bg-surface rounded-lg border px-3 py-1.5;
  }

  .ideasui-breadcrumb__list {
    @apply m-0 flex list-none flex-wrap items-center gap-1.5 p-0;
  }

  .ideasui-breadcrumb__item {
    @apply text-content-secondary inline-flex items-center gap-1.5;
  }

  .ideasui-breadcrumb__item[data-current='true'] {
    @apply text-content-primary font-medium;
  }

  .ideasui-breadcrumb__separator {
    @apply text-content-muted inline-flex shrink-0 items-center select-none;
  }
}
```

---

## 7. Accessibility Requirements (WCAG 2.1 AA)

- Always wraps in `<nav aria-label="Breadcrumb">` (overridable via `aria-label` when multiple exist)
- Uses semantic ordered list `<ol>` + `<li>`
- Active page carries `aria-current="page"` and renders as non-clickable text (not a link)
- Separators always carry `aria-hidden="true"`
- Uses `@ideasui/link` for parent links so keyboard focus rings (`outline-border-focus`) and router navigation work seamlessly
- Must pass `vitest-axe` with zero violations

---

## 8. Docs Showcases (`apps/docs/showcase/breadcrumb/`)

| Demo Key                | File                        | Description                                |
| ----------------------- | --------------------------- | ------------------------------------------ |
| `breadcrumb-default`    | `breadcrumb/default.tsx`    | Basic 3-level breadcrumb                   |
| `breadcrumb-variants`   | `breadcrumb/variants.tsx`   | `default`, `solid`, `bordered`             |
| `breadcrumb-sizes`      | `breadcrumb/sizes.tsx`      | `sm`, `md`, `lg`                           |
| `breadcrumb-separators` | `breadcrumb/separators.tsx` | Slash, ChevronRight, ArrowRight, Dot       |
| `breadcrumb-icons`      | `breadcrumb/icons.tsx`      | Home / Folder / File leading icons         |
| `breadcrumb-collapsed`  | `breadcrumb/collapsed.tsx`  | `maxItems` overflow collapse with ellipsis |

---

## 9. Definition of Done Checklist

- [ ] Package created at `packages/components/breadcrumb/` with `'use client';` in `src/index.ts`
- [ ] Reuses `@ideasui/link` via `workspace:*` (valid DAG composition)
- [ ] Recipe & `@layer components` CSS created at `packages/core/theme/src/recipes/breadcrumb/`
- [ ] Compound dot-notation (`Breadcrumb.Item`, `Breadcrumb.Separator`, `Breadcrumb.Ellipsis`) + named exports
- [ ] Re-exported from `@ideasui/react`
- [ ] `aria-current="page"` and `aria-hidden="true"` separator verified
- [ ] `vitest-axe` passes with 0 violations
- [ ] Storybook stories created in `packages/components/breadcrumb/stories/breadcrumb.stories.tsx`
- [ ] Registered in `components-registry.ts`, `components-props.ts`, `components-bem.ts`, `thumbnail-previews.tsx`, `meta.json`, and `showcase/index.ts`
- [ ] MDX page created at `apps/docs/content/react/components/(navigation)/breadcrumb.mdx`
- [ ] `pnpm run typecheck`, `pnpm run lint`, and `pnpm run test` pass cleanly
