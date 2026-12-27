# Progress Bar Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `ProgressBar` + `ProgressBarHeader` + `ProgressBarLabel` + `ProgressBarValue` + `ProgressBarTrack` + `ProgressBarIndicator` (Compound + Single Component Shorthand)
- **Package:** `@ideasui/progress-bar`
- **Directory:** `packages/components/progress-bar/`
- **Primary Exports:** `ProgressBar`, `ProgressBarHeader`, `ProgressBarLabel`, `ProgressBarValue`, `ProgressBarTrack`, `ProgressBarIndicator` (plus dot-notation `ProgressBar.Header`, `ProgressBar.Label`, `ProgressBar.Value`, `ProgressBar.Track`, `ProgressBar.Indicator` and all TypeScript types)
- **Category:** Feedback
- **Recipe Location:** `packages/core/theme/src/recipes/progress-bar/progress-bar.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/progress-bar/progress-bar.css`

### Purpose

`ProgressBar` communicates the completion status of a task or process — either as a **determinate** percentage (e.g., file upload, onboarding step, quota usage) or as an **indeterminate** animated bar when total duration is unknown. Built on `react-aria-components` `ProgressBar` for native ARIA progressbar semantics and localized number formatting.

> For circular/inline loading indicators without a known progress track, use `@ideasui/spinner`. For static quantitative gauges representing capacity rather than an active task, a future `@ideasui/meter` component is recommended.

Key Features:

- **Compound + Single Component (Shorthand) APIs** — pass `value`, `label`, `valueLabel`, `showValueLabel`, and `isIndeterminate` directly to `<ProgressBar />` **or** compose `<ProgressBar.Header>`, `<ProgressBar.Label>`, `<ProgressBar.Value>`, `<ProgressBar.Track>`, and `<ProgressBar.Indicator>` manually
- **Determinate & indeterminate modes** — smooth GPU-composited `transform: scaleX(...)` or `translateX(...)` fill animations
- **Semantic color presets** — `default`, `primary` (default), `secondary`, `tertiary`, `success`, `warning`, `danger`, `info`
- **Visual variants** — `solid` (default clean track + filled bar), `striped` (diagonal subtle stripes), `animated` (moving stripes for active transfers), `gradient` (smooth OKLCH tone shift)
- **Size scale** — `xs`, `sm`, `md` (default), `lg`
- **Border radius scale** — `none`, `sm`, `md`, `lg`, `full` (default)
- **Optional segmented/stepped look** — `segments` prop or stacked labels for multi-step flows
- **Label & value placement** — inline header row above track, `showValueLabel`, custom `formatOptions` (e.g., percent, bytes, currency)
- **Real IdeasUI OKLCH tokens** — `bg-surface-muted`, `bg-primary`, `bg-success`, `bg-warning`, `bg-danger`, `bg-info`, `text-content-primary`, `text-content-secondary`
- **RTL-aware fill origin** — uses logical CSS (`transform-origin: left` in LTR, `right` in RTL via `[dir="rtl"]` or `inset-inline-start`) so progress fills cleanly in both directions
- **Reduced motion aware** — respects `@media (prefers-reduced-motion: reduce)` for striped and indeterminate animations
- **`'use client'` SSR-safe entrypoint**
- **Zero-violation `vitest-axe` accessibility testing**

---

## 2. Package Architecture & Directory Map

```
packages/components/progress-bar/
├── src/
│   ├── progress-bar.tsx             ← Root ProgressBar (React Aria) + shorthand + dot-notation
│   ├── progress-bar-header.tsx      ← Flex row containing label + value
│   ├── progress-bar-label.tsx       ← Accessible label slot
│   ├── progress-bar-value.tsx       ← Formatted percentage / valueText readout
│   ├── progress-bar-track.tsx       ← Outer track container
│   ├── progress-bar-indicator.tsx   ← Animated fill bar
│   ├── progress-bar-context.ts      ← ProgressBarContext + required hook
│   ├── progress-bar.types.ts        ← Full TypeScript interfaces with JSDoc
│   └── index.ts                     ← 'use client' barrel export
├── __tests__/
│   └── progress-bar.test.tsx        ← Vitest + RTL + vitest-axe
├── stories/
│   └── progress-bar.stories.tsx     ← Storybook stories (@storybook/react-vite)
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/progress-bar/
├── progress-bar.ts                  ← Tailwind Variants tv() slot recipe
├── progress-bar.css                 ← @layer components standalone BEM CSS
└── index.ts                         ← Recipe barrel export
```

### Dependency Flow

```
@ideasui/progress-bar → @ideasui/theme, @ideasui/utils
@ideasui/react        → @ideasui/progress-bar (re-export in master barrel)
```

---

## 3. Component Architecture

### Slot Map

| Sub-Component          | `data-slot`              | Default Element  | Notes                                                 |
| ---------------------- | ------------------------ | ---------------- | ----------------------------------------------------- |
| `ProgressBar`          | `progress-bar`           | `<div>`          | React Aria `ProgressBar` root (`role="progressbar"`)  |
| `ProgressBarHeader`    | `progress-bar-header`    | `<div>`          | Flex row aligning label (`start`) and value (`end`)   |
| `ProgressBarLabel`     | `progress-bar-label`     | `<label>/<span>` | Automatically associated via `aria-labelledby`        |
| `ProgressBarValue`     | `progress-bar-value`     | `<span>`         | Formatted readout (`tabular-nums`)                    |
| `ProgressBarTrack`     | `progress-bar-track`     | `<div>`          | Full-width track (`overflow-hidden bg-surface-muted`) |
| `ProgressBarIndicator` | `progress-bar-indicator` | `<div>`          | Inner fill bar animated via `transform` / `width`     |

### BEM Class Names

- `.ideasui-progress-bar`
- `.ideasui-progress-bar--xs`, `.ideasui-progress-bar--sm`, `.ideasui-progress-bar--md`, `.ideasui-progress-bar--lg`
- `.ideasui-progress-bar--default`, `.ideasui-progress-bar--primary`, `.ideasui-progress-bar--secondary`, `.ideasui-progress-bar--tertiary`, `.ideasui-progress-bar--success`, `.ideasui-progress-bar--warning`, `.ideasui-progress-bar--danger`, `.ideasui-progress-bar--info`
- `.ideasui-progress-bar--solid`, `.ideasui-progress-bar--striped`, `.ideasui-progress-bar--animated`, `.ideasui-progress-bar--gradient`
- `.ideasui-progress-bar--radius-none`, `.ideasui-progress-bar--radius-sm`, `.ideasui-progress-bar--radius-md`, `.ideasui-progress-bar--radius-lg`, `.ideasui-progress-bar--radius-full`
- `.ideasui-progress-bar--indeterminate`
- `.ideasui-progress-bar__header`
- `.ideasui-progress-bar__label`
- `.ideasui-progress-bar__value`
- `.ideasui-progress-bar__track`
- `.ideasui-progress-bar__indicator`

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { ProgressBar } from '@ideasui/react';

// 1. Single Component (Shorthand)
<ProgressBar label="Uploading assets..." value={68} showValueLabel />

// 2. Indeterminate Loading
<ProgressBar label="Preparing build..." isIndeterminate color="primary" />

// 3. Striped & Animated Status
<ProgressBar
  label="Syncing database"
  value={45}
  color="success"
  variant="animated"
  size="lg"
  showValueLabel
/>

// 4. Custom Value Format
<ProgressBar
  label="Storage used"
  value={75}
  minValue={0}
  maxValue={100}
  valueLabel="75 GB of 100 GB"
  showValueLabel
  color="warning"
/>

// 5. Compound API (Full Control)
<ProgressBar value={82} color="info" size="md">
  <ProgressBar.Header>
    <ProgressBar.Label>Profile completion</ProgressBar.Label>
    <ProgressBar.Value />
  </ProgressBar.Header>
  <ProgressBar.Track>
    <ProgressBar.Indicator />
  </ProgressBar.Track>
</ProgressBar>
```

### TypeScript Definition (`progress-bar.types.ts`)

```tsx
import type { HTMLAttributes, ReactNode } from 'react';
import type { ProgressBarProps as AriaProgressBarProps } from 'react-aria-components';

/** Semantic color tone for the progress indicator. */
export type ProgressBarColor =
  'default' | 'primary' | 'secondary' | 'tertiary' | 'success' | 'warning' | 'danger' | 'info';

/** Visual style treatment for the indicator bar. */
export type ProgressBarVariant = 'solid' | 'striped' | 'animated' | 'gradient';

/** Height and typography density preset. */
export type ProgressBarSize = 'xs' | 'sm' | 'md' | 'lg';

/** Corner radius preset for track and indicator. */
export type ProgressBarRadius = 'none' | 'sm' | 'md' | 'lg' | 'full';

/** Slot class name overrides for ProgressBar sub-elements. */
export interface ProgressBarClassNames {
  readonly base?: string;
  readonly header?: string;
  readonly label?: string;
  readonly value?: string;
  readonly track?: string;
  readonly indicator?: string;
}

/** Props for the root `ProgressBar` component. */
export interface ProgressBarProps extends Omit<AriaProgressBarProps, 'className' | 'children'> {
  /** Visible label rendered in `ProgressBarLabel` (shorthand mode). */
  readonly label?: ReactNode;
  /** Shows the formatted percentage/value text beside the label. @default false */
  readonly showValueLabel?: boolean;
  /** Semantic color tone. @default 'primary' */
  readonly color?: ProgressBarColor;
  /** Visual bar variant. @default 'solid' */
  readonly variant?: ProgressBarVariant;
  /** Track height density preset. @default 'md' */
  readonly size?: ProgressBarSize;
  /** Corner radius preset. @default 'full' */
  readonly radius?: ProgressBarRadius;
  /** Extra root class name override. */
  readonly className?: string;
  /** Slot class name overrides. */
  readonly classNames?: ProgressBarClassNames;
  /** Optional compound children overriding shorthand layout. */
  readonly children?:
    ReactNode | ((renderProps: { percentage?: number; valueText?: string }) => ReactNode);
}

/** Props for `ProgressBarHeader`. */
export type ProgressBarHeaderProps = HTMLAttributes<HTMLDivElement>;

/** Props for `ProgressBarLabel`. */
export type ProgressBarLabelProps = HTMLAttributes<HTMLSpanElement>;

/** Props for `ProgressBarValue`. */
export interface ProgressBarValueProps extends HTMLAttributes<HTMLSpanElement> {
  /** Optional override text replacing the formatted value from context. */
  readonly children?: ReactNode;
}

/** Props for `ProgressBarTrack`. */
export type ProgressBarTrackProps = HTMLAttributes<HTMLDivElement>;

/** Props for `ProgressBarIndicator`. */
export type ProgressBarIndicatorProps = HTMLAttributes<HTMLDivElement>;
```

### Default Behavior Rules

- **Clamping:** Determinate `value` is clamped cleanly within `[minValue, maxValue]` (`0` to `100` by default) to compute `percentage`.
- **Indeterminate handling:** When `isIndeterminate={true}`, `aria-valuenow` is omitted per WAI-ARIA, `data-indeterminate="true"` is set on root, and the indicator animates continuously along the inline axis.
- **Accessible naming:** Either `label` / `<ProgressBar.Label>` or `aria-label` / `aria-labelledby` must be provided so screen readers announce what is progressing.
- **Tabular numerals:** `ProgressBarValue` applies `tabular-nums` so percentage updates never jitter horizontally.
- **GPU-friendly animation:** Indeterminate and striped animations use CSS `transform` / `background-position` only and honor `@media (prefers-reduced-motion: reduce)`.

---

## 5. Accessibility Requirements (WCAG 2.1 AA)

- Uses `react-aria-components` `ProgressBar` primitive for `role="progressbar"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, and `aria-valuetext`
- Automatically links `ProgressBarLabel` via `aria-labelledby`
- Omits `aria-valuenow` when `isIndeterminate` is `true`
- Meets WCAG 2.1 AA non-text contrast (`>= 3:1`) between track (`bg-surface-muted`) and indicator (`bg-primary`, etc.)
- Supports RTL mirroring via logical CSS (`inset-inline-start`, `start`/`end` alignment, RTL keyframe flip)
- Respects `@media (prefers-reduced-motion: reduce)` (replaces fast travel animation with a calm pulse)
- Must pass `vitest-axe` with **zero violations** (determinate, indeterminate, custom label, no visible label with `aria-label`, and compound API)

---

## 6. Docs Showcases (`apps/docs/showcase/progress-bar/`)

| Demo Key                     | File                             | Description                                                    |
| ---------------------------- | -------------------------------- | -------------------------------------------------------------- |
| `progress-bar-default`       | `progress-bar/default.tsx`       | Basic determinate progress bar with label and percentage       |
| `progress-bar-colors`        | `progress-bar/colors.tsx`        | Semantic color presets (`primary`, `success`, `warning`, etc.) |
| `progress-bar-sizes`         | `progress-bar/sizes.tsx`         | `xs`, `sm`, `md`, and `lg` track heights                       |
| `progress-bar-variants`      | `progress-bar/variants.tsx`      | `solid`, `striped`, `animated`, and `gradient`                 |
| `progress-bar-indeterminate` | `progress-bar/indeterminate.tsx` | Continuous indeterminate loading state                         |
| `progress-bar-value-format`  | `progress-bar/value-format.tsx`  | Custom `valueLabel` and `formatOptions` (e.g., GB, steps)      |
| `progress-bar-controlled`    | `progress-bar/controlled.tsx`    | Interactive simulation using IdeasUI `Button` controls         |
| `progress-bar-compound`      | `progress-bar/compound.tsx`      | Custom layout with `ProgressBar.Header`, `Track`, etc.         |
| `progress-bar-rtl`           | `progress-bar/rtl.tsx`           | Mandatory RTL layout check with `dir="rtl"` mirroring          |

---

## 7. Definition of Done Checklist

Follow [COMPONENT_CHECKLIST.md](../docs/COMPONENT_CHECKLIST.md):

- [ ] Package created at `packages/components/progress-bar/` with `'use client';` in `src/index.ts` and `tsup.config.ts` banner
- [ ] Compound dot-notation + named exports + **Single Component (Shorthand)** (`label`, `value`, `showValueLabel`, `isIndeterminate`, `formatOptions`)
- [ ] Explicit `displayName` set (`IdeasUI.ProgressBar`, `IdeasUI.ProgressBarHeader`, `IdeasUI.ProgressBarLabel`, `IdeasUI.ProgressBarValue`, `IdeasUI.ProgressBarTrack`, `IdeasUI.ProgressBarIndicator`)
- [ ] `React.forwardRef` + `useMemo` recipe/context memoization + `data-slot="*"` on every slot
- [ ] Added to `packages/core/react/package.json` + `src/index.ts` and linked via `pnpm install --offline`
- [ ] Recipe & `@layer components` CSS created at `packages/core/theme/src/recipes/progress-bar/` and imported in `recipes/index.ts` + `recipes/index.css`
- [ ] Semantic OKLCH tokens only (no raw Tailwind palette colors, no `dark:` prefix) + logical RTL properties
- [ ] Registered in `scripts/props-extractor/props-extractor.config.mjs` and extracted via `pnpm extract:props`
- [ ] Registered in `meta.json`, `components/index.mdx`, `components-registry.ts`, `apps/docs/components/mdx/thumbnails/`, `components-bem.ts`, and `showcase/index.ts`
- [ ] All showcases created in `apps/docs/showcase/progress-bar/` including mandatory `rtl.tsx`
- [ ] MDX page created at `apps/docs/content/react/components/(feedback)/progress-bar.mdx` with `<QuickNav>`, `<Preview>`, `## Accessibility`, `## Standalone CSS`, `### BEM CSS Classes`, and `<APIReferenceViewer componentName="progressBar" />`
- [ ] Storybook stories created using `@storybook/react-vite`
- [ ] Builds (`@ideasui/theme`, `@ideasui/progress-bar`, `@ideasui/styles`, `@ideasui/react`), `eslint --max-warnings=0`, typecheck, and `vitest-axe` pass cleanly
