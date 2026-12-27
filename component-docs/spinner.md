# Spinner Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `Spinner`
- **Package:** `@ideasui/spinner`
- **Directory:** `packages/components/spinner/`
- **Primary Exports:** `Spinner` (plus types `SpinnerProps`, `SpinnerSize`, `SpinnerColor`, `SpinnerVariant`, `SpinnerSpeed`, `SpinnerLabelPlacement`, `SpinnerClassNames`)
- **Category:** Feedback & Loading
- **Recipe Location:** `packages/core/theme/src/recipes/spinner/spinner.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/spinner/spinner.css`

### Purpose

`Spinner` communicates an indeterminate loading or pending state for buttons, cards, tables, forms, or full-page regions. It uses pure CSS animations powered by IdeasUI OKLCH tokens with full WCAG 2.1 AA live-region semantics and `prefers-reduced-motion` support.

Key Features:

- **Multiple visual styles** — `circular` (default SVG/border arc), `ring` (track + arc), `dots` (bouncing trio), `bars` (pulsing equalizer), `gradient` (conic sweep)
- **Size scale** — `xs`, `sm`, `md`, `lg`, `xl`
- **Semantic color presets** — `current` (inherits text color), `default`, `primary`, `secondary`, `tertiary`, `success`, `warning`, `danger`, `info`
- **Optional visible label** — `label` + `labelPlacement` (`bottom`, `top`, `start`, `end`)
- **Speed control** — `slow`, `normal` (default), `fast`
- **Accessible by default** — renders `role="status"` with `aria-live="polite"` and automatic `<span className="sr-only">` fallback when no visible `label` is provided
- **Reduced motion aware** — slows/softens animation under `@media (prefers-reduced-motion: reduce)` instead of hiding the loading indicator
- **Real IdeasUI OKLCH tokens** — `text-primary`, `border-primary`, `text-content-secondary`, `border-border-subtle`
- **`'use client'` SSR-safe entrypoint**
- **Zero-violation `vitest-axe` accessibility testing**

---

## 2. Package Architecture & Directory Map

```
packages/components/spinner/
├── src/
│   ├── spinner.tsx              ← Main component (forwardRef, displayName)
│   ├── spinner.types.ts         ← Full TypeScript interfaces with JSDoc
│   └── index.ts                 ← 'use client' barrel export
├── __tests__/
│   └── spinner.test.tsx         ← Vitest + RTL + vitest-axe
├── stories/
│   └── spinner.stories.tsx      ← Storybook stories (@storybook/react-vite)
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/spinner/
├── spinner.ts                   ← Tailwind Variants tv() slot recipe
├── spinner.css                  ← @layer components standalone BEM CSS
└── index.ts                     ← Recipe barrel export
```

### Dependency Flow

```
@ideasui/spinner → @ideasui/theme, @ideasui/utils
@ideasui/react   → @ideasui/spinner (re-export in master barrel)
```

---

## 3. Component Architecture

### Slot Map

| Slot            | `data-slot`       | Default Element | Notes                                          |
| --------------- | ----------------- | --------------- | ---------------------------------------------- |
| Root wrapper    | `spinner`         | `<div>`         | `role="status"`, `aria-live="polite"`          |
| Indicator track | `spinner-track`   | `<svg>`/`<div>` | Animated graphic (`aria-hidden="true"`)        |
| Label           | `spinner-label`   | `<span>`        | Optional visible status text                   |
| SR fallback     | `spinner-sr-only` | `<span>`        | Screen-reader-only `"Loading"` when no `label` |

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { Spinner } from '@ideasui/react';

// Default
<Spinner />

// With visible label
<Spinner label="Loading projects..." size="lg" color="primary" />

// Label beside spinner
<Spinner label="Syncing" labelPlacement="end" size="sm" variant="dots" />

// Inherits parent text color (e.g. inside Button)
<Spinner color="current" size="xs" aria-label="Saving" />
```

### TypeScript Definition (`spinner.types.ts`)

```tsx
import type { HTMLAttributes, ReactNode } from 'react';

export type SpinnerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type SpinnerVariant = 'circular' | 'ring' | 'dots' | 'bars' | 'gradient';
export type SpinnerColor =
  | 'current'
  | 'default'
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';
export type SpinnerSpeed = 'slow' | 'normal' | 'fast';
export type SpinnerLabelPlacement = 'bottom' | 'top' | 'start' | 'end';

export interface SpinnerClassNames {
  readonly base?: string;
  readonly indicator?: string;
  readonly label?: string;
}

export interface SpinnerProps extends HTMLAttributes<HTMLDivElement> {
  /** Visual spinner animation style. @default 'circular' */
  readonly variant?: SpinnerVariant;
  /** Diameter and stroke size preset. @default 'md' */
  readonly size?: SpinnerSize;
  /** Semantic color token. @default 'primary' */
  readonly color?: SpinnerColor;
  /** Animation speed preset. @default 'normal' */
  readonly speed?: SpinnerSpeed;
  /** Optional visible label text. */
  readonly label?: ReactNode;
  /** Position of the visible label relative to the indicator. @default 'bottom' */
  readonly labelPlacement?: SpinnerLabelPlacement;
  /** Accessible label used when no visible `label` is rendered. @default 'Loading' */
  readonly 'aria-label'?: string;
  /** Slot class name overrides. */
  readonly classNames?: SpinnerClassNames;
}
```

---

## 5. Animation & CSS Rules

- **No Tailwind v4 `rotate-*` conflict:** Keep rotation keyframes strictly on `rotate:` or `transform: rotate(...)` without mixing Tailwind `rotate-*` classes on the same node.
- **Compositor-friendly:** Animate only `transform` / `rotate` and `opacity`.
- **Reduced motion:** Under `@media (prefers-reduced-motion: reduce)`, reduce rotation speed or switch to a gentle opacity pulse so users still perceive the loading state without aggressive motion.

---

## 6. Accessibility Requirements (WCAG 2.1 AA)

- Root container exposes `role="status"` and `aria-live="polite"` (customizable to `assertive` via `aria-live` if urgent)
- Decorative SVG/dot/bar nodes are marked `aria-hidden="true"`
- When `label` is omitted, renders an `sr-only` element containing `aria-label` (default `"Loading"`)
- Meets contrast requirements against light and dark surfaces via OKLCH semantic tokens
- Must pass `vitest-axe` with **zero violations** (with and without `label`)

---

## 7. Docs Showcases (`apps/docs/showcase/spinner/`)

| Demo Key               | File                       | Description                                         |
| ---------------------- | -------------------------- | --------------------------------------------------- |
| `spinner-default`      | `spinner/default.tsx`      | Basic indeterminate spinner                         |
| `spinner-variants`     | `spinner/variants.tsx`     | `circular`, `ring`, `dots`, `bars`, `gradient`      |
| `spinner-sizes`        | `spinner/sizes.tsx`        | `xs`, `sm`, `md`, `lg`, `xl` scale                  |
| `spinner-colors`       | `spinner/colors.tsx`       | All semantic color presets + `current`              |
| `spinner-labels`       | `spinner/labels.tsx`       | `top`, `bottom`, `start`, and `end` label placement |
| `spinner-speeds`       | `spinner/speeds.tsx`       | `slow`, `normal`, and `fast` timing comparison      |
| `spinner-in-button`    | `spinner/in-button.tsx`    | Inline loading indicator inside `Button`            |
| `spinner-overlay-card` | `spinner/overlay-card.tsx` | Loading overlay inside a `Card` surface             |

---

## 8. Definition of Done Checklist

Follow [COMPONENT_CHECKLIST.md](../docs/COMPONENT_CHECKLIST.md):

- [ ] Package created at `packages/components/spinner/` with `'use client';` in `src/index.ts`
- [ ] Added to `packages/core/react/package.json` + `src/index.ts` and linked via `pnpm install --offline`
- [ ] Recipe & `@layer components` CSS created at `packages/core/theme/src/recipes/spinner/` and imported in `recipes/index.css`
- [ ] Registered in `scripts/props-extractor/props-extractor.config.mjs` and extracted via `pnpm extract:props`
- [ ] Registered in `meta.json`, `components/index.mdx`, `components-registry.ts`, `thumbnail-previews.tsx`, `components-bem.ts`, and `showcase/index.ts`
- [ ] MDX page created at `apps/docs/content/react/components/(feedback)/spinner.mdx`
- [ ] Storybook stories created using `@storybook/react-vite`
- [ ] Builds (`@ideasui/theme`, `@ideasui/spinner`, `@ideasui/styles`, `@ideasui/react`), `eslint --max-warnings=0`, typecheck, and `vitest-axe` pass cleanly
