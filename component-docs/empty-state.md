# Empty State Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `EmptyState` + `EmptyStateMedia` + `EmptyStateHeader` + `EmptyStateTitle` + `EmptyStateDescription` + `EmptyStateActions` (Compound + Single Component Shorthand)
- **Package:** `@ideasui/empty-state`
- **Directory:** `packages/components/empty-state/`
- **Primary Exports:** `EmptyState`, `EmptyStateMedia`, `EmptyStateHeader`, `EmptyStateTitle`, `EmptyStateDescription`, `EmptyStateActions` (plus dot-notation `EmptyState.Media`, `EmptyState.Header`, `EmptyState.Title`, `EmptyState.Description`, `EmptyState.Actions` and all TypeScript types)
- **Category:** Data Display
- **Recipe Location:** `packages/core/theme/src/recipes/empty-state/empty-state.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/empty-state/empty-state.css`

### Purpose

`EmptyState` communicates that a view, list, table, search result, or dashboard widget currently has no content to display — and guides users toward the next clear action (e.g., create an item, clear filters, retry loading, or upload a file). Composes naturally inside `@ideasui/table` (`emptyContent`), `@ideasui/card`, and full-page containers.

Key Features:

- **Compound + Single Component (Shorthand) APIs** — pass `icon`, `title`, `description`, and `action` directly to `<EmptyState />` **or** compose `<EmptyState.Media>`, `<EmptyState.Header>`, `<EmptyState.Title>`, `<EmptyState.Description>`, and `<EmptyState.Actions>` manually
- **Visual variants** — `default` (clean open layout), `bordered` (dashed or solid subtle container border), `surface` (elevated subtle card backdrop), `minimal` (compact inline message for sidebars/dropdowns)
- **Media variants** — `default` (bare icon/illustration), `icon` (rounded tinted icon badge container), `outline` (bordered icon tile)
- **Size density scale** — `sm` (compact for tables/popovers), `md` (default for cards/sections), `lg` (spacious for full-page states)
- **Alignment options** — `center` (default) and `start` (for editorial or split layouts)
- **Actions slot** — supports primary + secondary CTA buttons (`<Button>`), links, or custom footer content
- **Real IdeasUI OKLCH tokens** — `bg-surface`, `bg-surface-subtle`, `border-border-base`, `text-content-primary`, `text-content-secondary`, `text-content-muted`
- **Logical RTL properties** — `text-start` / `text-center`, logical padding/margins, clean icon + action mirroring
- **`'use client'` SSR-safe entrypoint**
- **Zero-violation `vitest-axe` accessibility testing**

---

## 2. Package Architecture & Directory Map

```
packages/components/empty-state/
├── src/
│   ├── empty-state.tsx               ← Root EmptyState + shorthand rendering + dot-notation
│   ├── empty-state-media.tsx         ← Icon / illustration container
│   ├── empty-state-header.tsx        ← Title + description group wrapper
│   ├── empty-state-title.tsx         ← Semantic heading/title slot
│   ├── empty-state-description.tsx   ← Supporting explanation copy
│   ├── empty-state-actions.tsx       ← Primary / secondary CTA row
│   ├── empty-state-context.ts        ← EmptyStateContext + required hook
│   ├── empty-state.types.ts          ← Full TypeScript interfaces with JSDoc
│   └── index.ts                      ← 'use client' barrel export
├── __tests__/
│   └── empty-state.test.tsx          ← Vitest + RTL + vitest-axe
├── stories/
│   └── empty-state.stories.tsx       ← Storybook stories (@storybook/react-vite)
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/empty-state/
├── empty-state.ts                    ← Tailwind Variants tv() slot recipe
├── empty-state.css                   ← @layer components standalone BEM CSS
└── index.ts                          ← Recipe barrel export
```

### Dependency Flow

```
@ideasui/empty-state → @ideasui/theme, @ideasui/utils
@ideasui/react       → @ideasui/empty-state (re-export in master barrel)
```

---

## 3. Component Architecture

### Slot Map

| Sub-Component           | `data-slot`               | Default Element | Notes                                                    |
| ----------------------- | ------------------------- | --------------- | -------------------------------------------------------- |
| `EmptyState`            | `empty-state`             | `<div>`         | Root layout container (`flex flex-col`)                  |
| `EmptyStateMedia`       | `empty-state-media`       | `<div>`         | Optional icon/illustration slot (`aria-hidden="true"`)   |
| `EmptyStateHeader`      | `empty-state-header`      | `<div>`         | Groups title and description with balanced max-width     |
| `EmptyStateTitle`       | `empty-state-title`       | `<h3>`          | Customizable heading via `as` or semantic default `<h3>` |
| `EmptyStateDescription` | `empty-state-description` | `<p>`           | Secondary explanatory text (`text-content-secondary`)    |
| `EmptyStateActions`     | `empty-state-actions`     | `<div>`         | Responsive wrapping flex row for CTA buttons / links     |

### BEM Class Names

- `.ideasui-empty-state`
- `.ideasui-empty-state--default`, `.ideasui-empty-state--bordered`, `.ideasui-empty-state--surface`, `.ideasui-empty-state--minimal`
- `.ideasui-empty-state--sm`, `.ideasui-empty-state--md`, `.ideasui-empty-state--lg`
- `.ideasui-empty-state--align-center`, `.ideasui-empty-state--align-start`
- `.ideasui-empty-state__media`, `.ideasui-empty-state__media--default`, `.ideasui-empty-state__media--icon`, `.ideasui-empty-state__media--outline`
- `.ideasui-empty-state__header`
- `.ideasui-empty-state__title`
- `.ideasui-empty-state__description`
- `.ideasui-empty-state__actions`

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { Button, EmptyState } from '@ideasui/react';
import { FolderOpen, SearchX } from 'lucide-react';

// 1. Single Component (Shorthand)
<EmptyState
  variant="bordered"
  icon={<FolderOpen className="h-6 w-6" />}
  title="No projects yet"
  description="Create your first project to organize components and documentation."
  action={<Button color="primary">Create project</Button>}
/>

// 2. Compact Table Empty State
<EmptyState
  size="sm"
  variant="minimal"
  icon={<SearchX className="h-5 w-5" />}
  title="No matching results"
  description="Try adjusting your search or filter criteria."
  action={
    <Button size="sm" variant="outline">
      Clear filters
    </Button>
  }
/>

// 3. Compound API (Full Control)
<EmptyState variant="surface" size="lg">
  <EmptyState.Media variant="icon">
    <FolderOpen className="h-6 w-6" />
  </EmptyState.Media>
  <EmptyState.Header>
    <EmptyState.Title>Your workspace is empty</EmptyState.Title>
    <EmptyState.Description>
      Invite teammates or import an existing repository to get started.
    </EmptyState.Description>
  </EmptyState.Header>
  <EmptyState.Actions>
    <Button color="primary">Import repo</Button>
    <Button variant="outline">Learn more</Button>
  </EmptyState.Actions>
</EmptyState>
```

### TypeScript Definition (`empty-state.types.ts`)

```tsx
import type { ElementType, HTMLAttributes, ReactNode } from 'react';

/** Visual container framing style for the empty state. */
export type EmptyStateVariant = 'default' | 'bordered' | 'surface' | 'minimal';

/** Padding and typography density preset. */
export type EmptyStateSize = 'sm' | 'md' | 'lg';

/** Horizontal content alignment. */
export type EmptyStateAlign = 'center' | 'start';

/** Visual wrapper treatment for `EmptyStateMedia`. */
export type EmptyStateMediaVariant = 'default' | 'icon' | 'outline';

/** Slot class name overrides for EmptyState sub-elements. */
export interface EmptyStateClassNames {
  readonly base?: string;
  readonly media?: string;
  readonly header?: string;
  readonly title?: string;
  readonly description?: string;
  readonly actions?: string;
}

/** Props for the root `EmptyState` component. */
export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Container framing style. @default 'default' */
  readonly variant?: EmptyStateVariant;
  /** Spacing and typography density. @default 'md' */
  readonly size?: EmptyStateSize;
  /** Content alignment. @default 'center' */
  readonly align?: EmptyStateAlign;
  /** Visual style for the shorthand icon container. @default 'icon' */
  readonly mediaVariant?: EmptyStateMediaVariant;
  /** Shorthand icon or illustration rendered inside `EmptyStateMedia`. */
  readonly icon?: ReactNode;
  /** Shorthand title rendered inside `EmptyStateTitle`. */
  readonly title?: ReactNode;
  /** Shorthand description rendered inside `EmptyStateDescription`. */
  readonly description?: ReactNode;
  /** Shorthand action buttons/links rendered inside `EmptyStateActions`. */
  readonly action?: ReactNode;
  /** Slot class name overrides. */
  readonly classNames?: EmptyStateClassNames;
  /** Compound children overriding shorthand layout. */
  readonly children?: ReactNode;
}

/** Props for `EmptyStateMedia`. */
export interface EmptyStateMediaProps extends HTMLAttributes<HTMLDivElement> {
  /** Visual wrapper style for the icon/illustration. */
  readonly variant?: EmptyStateMediaVariant;
}

/** Props for `EmptyStateHeader`. */
export type EmptyStateHeaderProps = HTMLAttributes<HTMLDivElement>;

/** Props for `EmptyStateTitle`. */
export interface EmptyStateTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Custom heading element to maintain proper document hierarchy. @default 'h3' */
  readonly as?: ElementType;
}

/** Props for `EmptyStateDescription`. */
export type EmptyStateDescriptionProps = HTMLAttributes<HTMLParagraphElement>;

/** Props for `EmptyStateActions`. */
export type EmptyStateActionsProps = HTMLAttributes<HTMLDivElement>;
```

### Default Behavior Rules

- **Shorthand vs. compound:** When `children` is omitted, `EmptyState` renders `EmptyStateMedia`, `EmptyStateHeader` (`EmptyStateTitle` + `EmptyStateDescription`), and `EmptyStateActions` from props. When `children` is passed, `children` renders inside `EmptyStateContext.Provider`.
- **Flexible heading hierarchy:** `EmptyStateTitle` defaults to `<h3>` and accepts `as="h2"` / `as="h4"` / `as="div"` so pages maintain strict WCAG heading order.
- **Readable measure:** `EmptyStateHeader` constrains copy width (`max-w-sm` / `max-w-md`) for comfortable scanning on wide viewports.
- **Responsive actions:** `EmptyStateActions` wraps cleanly on small viewports with consistent `gap-2` spacing.

---

## 5. Accessibility Requirements (WCAG 2.1 AA)

- Decorative icons inside `EmptyStateMedia` default to `aria-hidden="true"` (overrideable if passing a meaningful illustration with `alt`)
- Semantic heading (`<h3>` by default, customizable via `as`) and paragraph (`<p>`) structure
- Clear contrast ratios (`>= 4.5:1`) using `text-content-primary` and `text-content-secondary` on OKLCH surfaces
- Supports optional `role="status"` when dynamically displayed after an async filter/search returns zero matches
- Logical CSS alignment (`text-start`, `text-center`) for RTL compatibility
- Must pass `vitest-axe` with **zero violations** (default, bordered, surface, minimal, with actions, and inside `Table`)

---

## 6. Docs Showcases (`apps/docs/showcase/empty-state/`)

| Demo Key               | File                       | Description                                                 |
| ---------------------- | -------------------------- | ----------------------------------------------------------- |
| `empty-state-default`  | `empty-state/default.tsx`  | Standard empty state with icon, title, copy, and CTA button |
| `empty-state-variants` | `empty-state/variants.tsx` | `default`, `bordered`, `surface`, and `minimal`             |
| `empty-state-sizes`    | `empty-state/sizes.tsx`    | `sm`, `md`, and `lg` density presets                        |
| `empty-state-media`    | `empty-state/media.tsx`    | `default`, `icon`, and `outline` media container styles     |
| `empty-state-actions`  | `empty-state/actions.tsx`  | Primary + secondary CTA buttons and link actions            |
| `empty-state-in-table` | `empty-state/in-table.tsx` | Composed inside `<Table emptyContent={...} />`              |
| `empty-state-compound` | `empty-state/compound.tsx` | Full compound API with custom `as="h2"` heading             |
| `empty-state-rtl`      | `empty-state/rtl.tsx`      | Mandatory RTL layout check with `dir="rtl"` mirroring       |

---

## 7. Definition of Done Checklist

Follow [COMPONENT_CHECKLIST.md](../docs/COMPONENT_CHECKLIST.md):

- [ ] Package created at `packages/components/empty-state/` with `'use client';` in `src/index.ts` and `tsup.config.ts` banner
- [ ] Compound dot-notation + named exports + **Single Component (Shorthand)** (`icon`, `title`, `description`, `action`)
- [ ] Explicit `displayName` set (`IdeasUI.EmptyState`, `IdeasUI.EmptyStateMedia`, `IdeasUI.EmptyStateHeader`, `IdeasUI.EmptyStateTitle`, `IdeasUI.EmptyStateDescription`, `IdeasUI.EmptyStateActions`)
- [ ] `React.forwardRef` + `useMemo` recipe/context memoization + `data-slot="*"` on every slot
- [ ] Added to `packages/core/react/package.json` + `src/index.ts` and linked via `pnpm install --offline`
- [ ] Recipe & `@layer components` CSS created at `packages/core/theme/src/recipes/empty-state/` and imported in `recipes/index.ts` + `recipes/index.css`
- [ ] Semantic OKLCH tokens only (no raw Tailwind palette colors, no `dark:` prefix) + logical RTL properties
- [ ] Registered in `scripts/props-extractor/props-extractor.config.mjs` and extracted via `pnpm extract:props`
- [ ] Registered in `meta.json`, `components/index.mdx`, `components-registry.ts`, `apps/docs/components/mdx/thumbnails/`, `components-bem.ts`, and `showcase/index.ts`
- [ ] All showcases created in `apps/docs/showcase/empty-state/` including mandatory `rtl.tsx`
- [ ] MDX page created at `apps/docs/content/react/components/(data-display)/empty-state.mdx` with `<QuickNav>`, `<Preview>`, `## Accessibility`, `## Standalone CSS`, `### BEM CSS Classes`, and `<APIReferenceViewer componentName="emptyState" />`
- [ ] Storybook stories created using `@storybook/react-vite`
- [ ] Builds (`@ideasui/theme`, `@ideasui/empty-state`, `@ideasui/styles`, `@ideasui/react`), `eslint --max-warnings=0`, typecheck, and `vitest-axe` pass cleanly
