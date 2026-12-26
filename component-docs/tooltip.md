# Tooltip Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `Tooltip` + `TooltipTrigger` + `TooltipContent` + `TooltipArrow` (Compound + Single Component Shorthand)
- **Package:** `@ideasui/tooltip`
- **Directory:** `packages/components/tooltip/`
- **Primary Exports:** `Tooltip`, `TooltipTrigger`, `TooltipContent`, `TooltipArrow` (plus dot-notation `Tooltip.Trigger`, `Tooltip.Content`, `Tooltip.Arrow`)
- **Category:** Overlays & Floating
- **Recipe Location:** `packages/core/theme/src/recipes/tooltip/tooltip.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/tooltip/tooltip.css`

### Purpose

`Tooltip` displays a brief, contextual label or hint when a user hovers over or focuses a trigger element. It reuses **`@ideasui/overlay`** (`OverlayArrow`, `OVERLAY_Z_INDEX.tooltip = 80`) and React Aria `TooltipTrigger` / `Tooltip` for WCAG 2.1 AA accessibility, smart collision flipping, instant hover-group warm-up, and smooth reduced-motion-safe animations.

Key Features:

- **Built on `@ideasui/overlay`** — reuses shared `OverlayArrow` and `OVERLAY_Z_INDEX.tooltip = 80` (stacks cleanly above `DropdownMenu`, `Popover`, and `Modal`)
- **Compound + Single Component (Shorthand) APIs** — pass `content` directly to `<Tooltip content="Copy link"><Button /></Tooltip>` **or** compose `<Tooltip.Trigger>`, `<Tooltip.Content>`, `<Tooltip.Arrow>`
- **Placement & auto-flip** — `top` (default), `bottom`, `start`, `end` (plus aligned start/end variants), with automatic collision flipping (`shouldFlip`)
- **Optional arrow indicator** — `showArrow` renders a direction-aware arrow matching the tooltip surface token
- **Timing controls** — configurable `delay` (open delay) and `closeDelay` (exit delay), plus instant warm-up across sibling tooltips handled by React Aria
- **Focus & hover triggers** — opens on hover and keyboard focus by default; supports `trigger="focus"` for focus-only tooltips
- **Color & size presets** — `sm`, `md`, `lg` sizes and semantic colors (`default`, `primary`, `secondary`, `success`, `warning`, `danger`, `info`)
- **WCAG 1.4.13 compliant** — dismissible via `Escape`, hoverable, and persistent until hover/focus leaves
- **Real IdeasUI OKLCH tokens** — `bg-surface-inverse`, `text-content-inverse`, `bg-surface-overlay`, `border-border-base`, semantic status tokens
- **`'use client'` SSR-safe entrypoint**
- **Zero-violation `vitest-axe` accessibility testing**

---

## 2. Package Architecture & Directory Map

```
packages/components/tooltip/
├── src/
│   ├── tooltip.tsx              ← Root Tooltip + shorthand rendering + dot-notation attachments
│   ├── tooltip-trigger.tsx      ← Trigger passthrough wrapper
│   ├── tooltip-content.tsx      ← Reuses React Aria Tooltip with z-[80] and tv() recipe
│   ├── tooltip-arrow.tsx        ← Reuses @ideasui/overlay OverlayArrow
│   ├── tooltip-context.ts       ← TooltipContext + required hook
│   ├── tooltip.types.ts         ← Full TypeScript interfaces with JSDoc
│   └── index.ts                 ← 'use client' barrel export
├── __tests__/
│   └── tooltip.test.tsx         ← Vitest + RTL + vitest-axe
├── stories/
│   └── tooltip.stories.tsx      ← Storybook stories (@storybook/react-vite)
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/tooltip/
├── tooltip.ts                   ← Tailwind Variants tv() slot recipe
├── tooltip.css                  ← @layer components standalone BEM CSS
└── index.ts                     ← Recipe barrel export
```

### Dependency Flow

```
@ideasui/tooltip → @ideasui/overlay, @ideasui/theme, @ideasui/utils, react-aria-components
@ideasui/react   → @ideasui/tooltip (re-export in master barrel)
```

---

## 3. Component Architecture

### Slot Map

| Sub-Component    | `data-slot`       | Default Element | Notes                                                               |
| ---------------- | ----------------- | --------------- | ------------------------------------------------------------------- |
| `Tooltip`        | `tooltip`         | React Aria root | `TooltipTrigger` state & context provider                           |
| `TooltipTrigger` | `tooltip-trigger` | child element   | Receives `aria-describedby` while tooltip is open                   |
| `TooltipContent` | `tooltip-content` | `<div>`         | `role="tooltip"` positioned at `OVERLAY_Z_INDEX.tooltip` (`z-[80]`) |
| `TooltipArrow`   | `overlay-arrow`   | `<svg>`         | Reused from `@ideasui/overlay`, rotates per placement               |

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { Button, Tooltip } from '@ideasui/react';
import { Copy } from 'lucide-react';

// 1. Single Component (Shorthand)
<Tooltip content="Copy link" placement="top" showArrow>
  <Button isIconOnly aria-label="Copy link" variant="ghost">
    <Copy className="size-4" />
  </Button>
</Tooltip>

// 2. Compound API (Full Control)
<Tooltip delay={300} closeDelay={150}>
  <Tooltip.Trigger>
    <Button variant="outline">Hover me</Button>
  </Tooltip.Trigger>
  <Tooltip.Content color="default" placement="bottom" size="md">
    <Tooltip.Arrow />
    <span>Changes sync automatically across devices.</span>
  </Tooltip.Content>
</Tooltip>
```

### TypeScript Definition (`tooltip.types.ts`)

```tsx
import type { CSSProperties, ReactNode } from 'react';

export type TooltipSize = 'sm' | 'md' | 'lg';
export type TooltipColor =
  'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
export type TooltipPlacement =
  'top' | 'top start' | 'top end' | 'bottom' | 'bottom start' | 'bottom end' | 'start' | 'end';
export type TooltipTriggerMode = 'hover' | 'focus';

export interface TooltipClassNames {
  readonly content?: string;
  readonly arrow?: string;
}

export interface TooltipProps {
  /** Shorthand tooltip text or content. When provided, `children` acts as the trigger. */
  readonly content?: ReactNode;
  /** Controlled open state. */
  readonly isOpen?: boolean;
  /** Uncontrolled initial open state. @default false */
  readonly defaultOpen?: boolean;
  /** Fired when open state changes. */
  readonly onOpenChange?: (isOpen: boolean) => void;
  /** Preferred placement relative to the trigger. @default 'top' */
  readonly placement?: TooltipPlacement;
  /** Automatically flip placement when viewport space is insufficient. @default true */
  readonly shouldFlip?: boolean;
  /** Distance from trigger element in pixels. @default 6 */
  readonly offset?: number;
  /** Cross-axis offset in pixels. @default 0 */
  readonly crossOffset?: number;
  /** Displays the directional arrow indicator. @default true */
  readonly showArrow?: boolean;
  /** Tooltip padding and text size preset. @default 'md' */
  readonly size?: TooltipSize;
  /** Semantic surface color preset. @default 'default' */
  readonly color?: TooltipColor;
  /** Delay before opening on hover in milliseconds. @default 300 */
  readonly delay?: number;
  /** Delay before closing after hover leaves in milliseconds. @default 150 */
  readonly closeDelay?: number;
  /** Disables the tooltip while keeping the trigger interactive. @default false */
  readonly isDisabled?: boolean;
  /** Open trigger mode (`'focus'` suppresses hover opening). @default 'hover' */
  readonly trigger?: TooltipTriggerMode;
  /** Slot class name overrides. */
  readonly classNames?: TooltipClassNames;
  /** Custom class names merged onto the tooltip surface. */
  readonly className?: string;
  /** Inline style overrides for the tooltip surface. */
  readonly style?: CSSProperties;
  /** Trigger element (shorthand) or compound sub-components. */
  readonly children: ReactNode;
}
```

---

## 5. Animation & Stacking Rules

- **Layering:** Uses `OVERLAY_Z_INDEX.tooltip` (`80`) from `@ideasui/overlay` so tooltips always appear above `DropdownMenu` (`50`), `Popover` (`60`), and `Modal` (`70`).
- **Auto-flip:** `shouldFlip={true}` flips the tooltip and rotates `TooltipArrow` automatically via React Aria's `data-placement` attribute.
- **Animations:** Crisp `opacity` + subtle `transform` slide (`4px`) keyed on `data-placement` (never mixing CSS `transform:` with Tailwind v4 `scale-*` / `translate-*` utilities).
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` disables open/close transitions and animations.
- **Non-blocking:** Does not lock page scroll or steal focus from the trigger element.

---

## 6. Accessibility Requirements (WCAG 2.1 AA / 1.4.13)

- Built on React Aria `TooltipTrigger` + `Tooltip` (`role="tooltip"`)
- Automatically links trigger to tooltip via `aria-describedby` while visible
- Opens on both hover and keyboard focus (unless `trigger="focus"` is specified)
- **Dismissible:** Pressing `Escape` immediately hides the tooltip without losing trigger focus
- **Hoverable:** Moving the pointer onto the tooltip content keeps it visible
- **Persistent:** Remains visible until hover/focus leaves or `Escape` is pressed
- Never wrap non-interactive disabled controls without a focusable wrapper (document this pattern in showcases)
- Must pass `vitest-axe` with **zero violations** (closed and open states)

---

## 7. Docs Showcases (`apps/docs/showcase/tooltip/`)

| Demo Key               | File                       | Description                                                  |
| ---------------------- | -------------------------- | ------------------------------------------------------------ |
| `tooltip-default`      | `tooltip/default.tsx`      | Basic shorthand tooltip on hover & focus                     |
| `tooltip-compound`     | `tooltip/compound.tsx`     | Compound API with `Tooltip.Trigger`, `.Content`, `.Arrow`    |
| `tooltip-placements`   | `tooltip/placements.tsx`   | `top`, `bottom`, `start`, `end`, and aligned placements      |
| `tooltip-colors`       | `tooltip/colors.tsx`       | `default`, `primary`, `success`, `warning`, `danger`, `info` |
| `tooltip-sizes`        | `tooltip/sizes.tsx`        | `sm`, `md`, and `lg` presets                                 |
| `tooltip-arrow`        | `tooltip/arrow.tsx`        | With vs. without arrow indicator                             |
| `tooltip-delays`       | `tooltip/delays.tsx`       | Custom `delay` and `closeDelay` timing                       |
| `tooltip-controlled`   | `tooltip/controlled.tsx`   | Controlled `isOpen` + `onOpenChange`                         |
| `tooltip-rich-content` | `tooltip/rich-content.tsx` | Multi-line title + description + `<kbd>` shortcut hint       |
| `tooltip-in-modal`     | `tooltip/in-modal.tsx`     | Tooltip stacked cleanly above a `Modal` (`z-[80]`)           |

---

## 8. Definition of Done Checklist

Follow [COMPONENT_CHECKLIST.md](../docs/COMPONENT_CHECKLIST.md):

- [ ] Package created at `packages/components/tooltip/` with `'use client';` in `src/index.ts`
- [ ] Reuses `@ideasui/overlay` (`OverlayArrow`, `OVERLAY_Z_INDEX`) via `workspace:*`
- [ ] Compound dot-notation + named exports + **Single Component (Shorthand)** (`content`)
- [ ] Added to `packages/core/react/package.json` + `src/index.ts` and linked via `pnpm install --offline`
- [ ] Recipe & `@layer components` CSS created at `packages/core/theme/src/recipes/tooltip/` and imported in `recipes/index.css`
- [ ] Registered in `scripts/props-extractor/props-extractor.config.mjs` and extracted via `pnpm extract:props`
- [ ] Registered in `meta.json`, `components/index.mdx`, `components-registry.ts`, `thumbnail-previews.tsx`, `components-bem.ts`, and `showcase/index.ts`
- [ ] MDX page created at `apps/docs/content/react/components/(overlays)/tooltip.mdx`
- [ ] Storybook stories created using `@storybook/react-vite`
- [ ] Builds (`@ideasui/theme`, `@ideasui/tooltip`, `@ideasui/styles`, `@ideasui/react`), `eslint --max-warnings=0`, typecheck, and `vitest-axe` pass cleanly
