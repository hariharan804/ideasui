# Popover Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `Popover` + `PopoverTrigger` + `PopoverContent` + `PopoverArrow` + `PopoverHeader` + `PopoverTitle` + `PopoverDescription` + `PopoverBody` + `PopoverFooter` + `PopoverCloseButton` (Compound + Single Component Shorthand)
- **Package:** `@ideasui/popover`
- **Directory:** `packages/components/popover/`
- **Primary Exports:** `Popover`, `PopoverTrigger`, `PopoverContent`, `PopoverArrow`, `PopoverHeader`, `PopoverTitle`, `PopoverDescription`, `PopoverBody`, `PopoverFooter`, `PopoverCloseButton` (plus dot-notation `Popover.Trigger`, `Popover.Content`, `Popover.Arrow`, `Popover.Header`, `Popover.Title`, `Popover.Description`, `Popover.Body`, `Popover.Footer`, `Popover.CloseButton`)
- **Category:** Overlays & Floating
- **Recipe Location:** `packages/core/theme/src/recipes/popover/popover.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/popover/popover.css`

### Purpose

`Popover` displays rich, interactive floating content (forms, filters, previews, quick settings) anchored to a trigger element without interrupting the full page like a `Modal`. It reuses **`@ideasui/overlay`** (`OverlayPositioner`, `OverlayArrow`, `OVERLAY_Z_INDEX.popover = 60`, `shouldFlip`, portal, SSR safety) and React Aria (`DialogTrigger`, `Popover`, `Dialog`) for WCAG 2.1 AA focus management, collision detection, and smooth reduced-motion-safe animations.

Key Features:

- **Built on `@ideasui/overlay`** — reuses shared `OverlayPositioner`, `OverlayArrow`, and `OVERLAY_Z_INDEX.popover = 60` (stacks above `DropdownMenu = 50`, below `Modal = 70` and `Tooltip = 80`; safely elevates when rendered inside a `Modal`)
- **Compound + Single Component (Shorthand) APIs** — pass `trigger`, `title`, `description`, `footer` directly to `<Popover />` **or** compose `<Popover.Trigger>`, `<Popover.Content>`, `<Popover.Header>`, `<Popover.Body>`, `<Popover.Footer>`, `<Popover.Arrow>` manually
- **Controlled & uncontrolled** — `isOpen` + `onOpenChange` or `defaultOpen`
- **Placement & auto-flip** — `bottom` (default), `top`, `start`, `end`, and aligned variants (`bottom start`, `top end`, etc.) with `shouldFlip`, `offset`, `crossOffset`
- **Optional arrow indicator** — `showArrow` renders a direction-aware arrow matching the popover surface
- **Backdrop variants** — `transparent` (default), `opaque`, `blur`
- **Size scale** — `auto`, `xs`, `sm`, `md`, `lg`
- **Scrollbar-safe open/close** — defaults `isNonModal={true}` so opening a popover does not lock or blink the page scrollbar
- **Dismiss controls** — `isDismissable` (outside click), `isKeyboardDismissDisabled` (Escape), optional `Popover.CloseButton`
- **Real IdeasUI OKLCH tokens** — `bg-surface-overlay`, `border-border-base`, `text-content-primary`, `text-content-secondary`, `data-[focus-visible]:outline-border-focus`
- **`'use client'` SSR-safe entrypoint**
- **Zero-violation `vitest-axe` accessibility testing**

---

## 2. Package Architecture & Directory Map

```
packages/components/popover/
├── src/
│   ├── popover.tsx              ← Root Popover + shorthand rendering + dot-notation attachments
│   ├── popover-trigger.tsx      ← Trigger passthrough wrapper
│   ├── popover-content.tsx      ← Reuses @ideasui/overlay OverlayPositioner + AriaDialog
│   ├── popover-arrow.tsx        ← Reuses @ideasui/overlay OverlayArrow
│   ├── popover-header.tsx       ← Header slot (title + description + optional divider)
│   ├── popover-title.tsx        ← Semantic heading (aria-labelledby)
│   ├── popover-description.tsx  ← Accessible description (aria-describedby)
│   ├── popover-body.tsx         ← Main content region
│   ├── popover-footer.tsx       ← Footer actions slot (justify start/center/end/between)
│   ├── popover-close-button.tsx ← Accessible close button (aria-label="Close")
│   ├── popover-context.ts       ← PopoverContext + required hook
│   ├── popover.types.ts         ← Full TypeScript interfaces with JSDoc
│   └── index.ts                 ← 'use client' barrel export
├── __tests__/
│   └── popover.test.tsx         ← Vitest + RTL + vitest-axe
├── stories/
│   └── popover.stories.tsx      ← Storybook stories (@storybook/react-vite)
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/popover/
├── popover.ts                   ← Tailwind Variants tv() slot recipe
├── popover.css                  ← @layer components standalone BEM CSS
└── index.ts                     ← Recipe barrel export
```

### Dependency Flow

```
@ideasui/popover → @ideasui/overlay, @ideasui/theme, @ideasui/utils, react-aria-components
@ideasui/react   → @ideasui/popover (re-export in master barrel)
```

---

## 3. Component Architecture

### Slot Map

| Sub-Component        | `data-slot`            | Default Element | Notes                                                    |
| -------------------- | ---------------------- | --------------- | -------------------------------------------------------- |
| `Popover`            | `popover`              | React Aria root | `DialogTrigger` state & context provider                 |
| `PopoverTrigger`     | `popover-trigger`      | child element   | Receives `aria-haspopup="dialog"`, `aria-expanded`       |
| `PopoverContent`     | `popover-content`      | `<div>`         | Inside `OverlayPositioner` (`layer="popover"`, `z-[60]`) |
| `PopoverArrow`       | `overlay-arrow`        | `<svg>`         | Reused from `@ideasui/overlay`, rotates per placement    |
| `PopoverHeader`      | `popover-header`       | `<div>`         | Optional top heading area                                |
| `PopoverTitle`       | `popover-title`        | `<h3>`          | Auto-linked via `aria-labelledby`                        |
| `PopoverDescription` | `popover-description`  | `<p>`           | Auto-linked via `aria-describedby`                       |
| `PopoverBody`        | `popover-body`         | `<div>`         | Main popover body content                                |
| `PopoverFooter`      | `popover-footer`       | `<div>`         | Bottom action row                                        |
| `PopoverCloseButton` | `popover-close-button` | `<button>`      | Closes popover (`aria-label="Close"`)                    |

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { Button, InputField, Popover } from '@ideasui/react';

// 1. Single Component (Shorthand)
<Popover
  trigger={<Button variant="outline">Quick Edit</Button>}
  title="Rename item"
  description="Update the display name shown across your workspace."
  showArrow
  footer={
    <Button size="sm" variant="solid">
      Save
    </Button>
  }
>
  <InputField label="Name" placeholder="Design System" />
</Popover>

// 2. Compound API (Full Control)
<Popover>
  <Popover.Trigger>
    <Button variant="outline">Dimensions</Button>
  </Popover.Trigger>
  <Popover.Content placement="bottom start" size="sm">
    <Popover.Arrow />
    <Popover.Header hasDivider>
      <Popover.Title>Dimensions</Popover.Title>
      <Popover.Description>Set the layer width and height.</Popover.Description>
    </Popover.Header>
    <Popover.Body>
      <div className="flex flex-col gap-3">
        <InputField label="Width" defaultValue="100%" size="sm" />
        <InputField label="Height" defaultValue="auto" size="sm" />
      </div>
    </Popover.Body>
  </Popover.Content>
</Popover>
```

### TypeScript Definition (`popover.types.ts`)

```tsx
import type { CSSProperties, ReactNode } from 'react';

export type PopoverSize = 'auto' | 'xs' | 'sm' | 'md' | 'lg';
export type PopoverBackdropVariant = 'transparent' | 'opaque' | 'blur';
export type PopoverFooterJustify = 'start' | 'center' | 'end' | 'between';
export type PopoverPlacement =
  'top' | 'top start' | 'top end' | 'bottom' | 'bottom start' | 'bottom end' | 'start' | 'end';

export interface PopoverClassNames {
  readonly content?: string;
  readonly arrow?: string;
  readonly header?: string;
  readonly title?: string;
  readonly description?: string;
  readonly body?: string;
  readonly footer?: string;
  readonly closeButton?: string;
}

export interface PopoverProps {
  /** Trigger element for shorthand API. */
  readonly trigger?: ReactNode;
  /** Controlled open state. */
  readonly isOpen?: boolean;
  /** Uncontrolled initial open state. @default false */
  readonly defaultOpen?: boolean;
  /** Fired when open state changes. */
  readonly onOpenChange?: (isOpen: boolean) => void;
  /** Preferred placement relative to the trigger. @default 'bottom' */
  readonly placement?: PopoverPlacement;
  /** Automatically flip placement when viewport space is insufficient. @default true */
  readonly shouldFlip?: boolean;
  /** Distance from trigger element in pixels. @default 8 */
  readonly offset?: number;
  /** Cross-axis offset in pixels. @default 0 */
  readonly crossOffset?: number;
  /** Displays the directional arrow indicator. @default false */
  readonly showArrow?: boolean;
  /** Popover width preset. @default 'sm' */
  readonly size?: PopoverSize;
  /** Optional backdrop overlay behind the popover. @default 'transparent' */
  readonly backdrop?: PopoverBackdropVariant;
  /** Closes when clicking outside the popover. @default true */
  readonly isDismissable?: boolean;
  /** Prevents Escape key from closing the popover. @default false */
  readonly isKeyboardDismissDisabled?: boolean;
  /** Prevents scroll-lock blink on page open. @default true */
  readonly isNonModal?: boolean;
  /** Shorthand title rendered inside `PopoverHeader > PopoverTitle`. */
  readonly title?: ReactNode;
  /** Shorthand description rendered inside `PopoverHeader > PopoverDescription`. */
  readonly description?: ReactNode;
  /** Shorthand footer actions rendered inside `PopoverFooter`. */
  readonly footer?: ReactNode;
  /** Adds bottom divider to shorthand header. @default false */
  readonly hasHeaderDivider?: boolean;
  /** Adds top divider to shorthand footer. @default false */
  readonly hasFooterDivider?: boolean;
  /** Horizontal alignment for shorthand footer actions. @default 'end' */
  readonly footerJustify?: PopoverFooterJustify;
  /** Slot class name overrides. */
  readonly classNames?: PopoverClassNames;
  /** Custom class names merged onto the popover surface. */
  readonly className?: string;
  /** Inline style overrides for the popover surface. */
  readonly style?: CSSProperties;
  /** Popover body (shorthand) or compound sub-components. */
  readonly children?: ReactNode;
}
```

---

## 5. Animation, Positioning & Stacking Rules

- **Layering:** Uses `OVERLAY_Z_INDEX.popover` (`60`) from `@ideasui/overlay`, with safe elevation when opened inside a `Modal` (`z-[70]`).
- **Auto-flip:** `shouldFlip={true}` flips the popover and rotates `PopoverArrow` automatically via React Aria's `data-placement` attribute.
- **No scrollbar blink:** Defaults `isNonModal={true}` so opening a popover does not toggle `overflow: hidden` on `<html>` / `<body>`.
- **Animations:** Crisp `opacity` + `transform: scale(0.97)` with directional offset (`4px`) keyed on `data-placement` (never mixing CSS `transform:` with Tailwind v4 `scale-*` / `translate-*` utilities).
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` disables open/close transitions and animations.

---

## 6. Accessibility Requirements (WCAG 2.1 AA)

- Built on React Aria `DialogTrigger`, `Popover`, and `Dialog` (`role="dialog"`)
- Trigger exposes `aria-haspopup="dialog"` and `aria-expanded`
- `PopoverTitle` and `PopoverDescription` auto-link via `aria-labelledby` and `aria-describedby`
- Moves focus into the dialog on open (when interactive controls are present) and restores focus to the trigger on close
- Pressing `Escape` closes the popover unless `isKeyboardDismissDisabled` is `true`
- Must NOT be hijacked by broad global `[role='dialog']` CSS rules in docs
- Must pass `vitest-axe` with **zero violations** (open popover, with form inputs, and with arrow)

---

## 7. Docs Showcases (`apps/docs/showcase/popover/`)

| Demo Key              | File                      | Description                                                    |
| --------------------- | ------------------------- | -------------------------------------------------------------- |
| `popover-default`     | `popover/default.tsx`     | Basic compound popover with trigger and content                |
| `popover-shorthand`   | `popover/shorthand.tsx`   | Single Component (Shorthand) with `trigger`, `title`, `footer` |
| `popover-placements`  | `popover/placements.tsx`  | `top`, `bottom`, `start`, `end`, and aligned placements        |
| `popover-arrow`       | `popover/arrow.tsx`       | Directional arrow indicator across placements                  |
| `popover-sizes`       | `popover/sizes.tsx`       | `auto`, `xs`, `sm`, `md`, and `lg` width presets               |
| `popover-backdrop`    | `popover/backdrop.tsx`    | `transparent`, `opaque`, and `blur` backdrops                  |
| `popover-form`        | `popover/form.tsx`        | Interactive filter/settings form with `InputField` & `Switch`  |
| `popover-controlled`  | `popover/controlled.tsx`  | Controlled `isOpen` + `onOpenChange` state                     |
| `popover-dismissable` | `popover/dismissable.tsx` | Toggle `isDismissable` for outside-click behavior              |
| `popover-in-modal`    | `popover/in-modal.tsx`    | Composing `Popover` cleanly inside a `Modal` dialog            |

---

## 8. Definition of Done Checklist

Follow [COMPONENT_CHECKLIST.md](../docs/COMPONENT_CHECKLIST.md):

- [ ] Package created at `packages/components/popover/` with `'use client';` in `src/index.ts`
- [ ] Reuses `@ideasui/overlay` (`OverlayPositioner`, `OverlayArrow`, `OVERLAY_Z_INDEX`) via `workspace:*`
- [ ] Compound dot-notation + named exports + **Single Component (Shorthand)** (`trigger`, `title`, `description`, `footer`)
- [ ] Added to `packages/core/react/package.json` + `src/index.ts` and linked via `pnpm install --offline`
- [ ] Recipe & `@layer components` CSS created at `packages/core/theme/src/recipes/popover/` and imported in `recipes/index.css`
- [ ] Registered in `scripts/props-extractor/props-extractor.config.mjs` and extracted via `pnpm extract:props`
- [ ] Registered in `meta.json`, `components/index.mdx`, `components-registry.ts`, `thumbnail-previews.tsx`, `components-bem.ts`, and `showcase/index.ts`
- [ ] MDX page created at `apps/docs/content/react/components/(overlays)/popover.mdx`
- [ ] Storybook stories created using `@storybook/react-vite`
- [ ] Builds (`@ideasui/theme`, `@ideasui/popover`, `@ideasui/styles`, `@ideasui/react`), `eslint --max-warnings=0`, typecheck, and `vitest-axe` pass cleanly
