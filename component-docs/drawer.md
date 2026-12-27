# Drawer Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `Drawer` + `DrawerTrigger` + `DrawerContent` + `DrawerHeader` + `DrawerTitle` + `DrawerDescription` + `DrawerBody` + `DrawerFooter` + `DrawerCloseButton` (Compound + Controlled/Uncontrolled)
- **Package:** `@ideasui/drawer`
- **Directory:** `packages/components/drawer/`
- **Primary Exports:** `Drawer`, `DrawerTrigger`, `DrawerContent`, `DrawerHeader`, `DrawerTitle`, `DrawerDescription`, `DrawerBody`, `DrawerFooter`, `DrawerCloseButton` (plus dot-notation `Drawer.Trigger`, `Drawer.Content`, `Drawer.Header`, `Drawer.Title`, `Drawer.Description`, `Drawer.Body`, `Drawer.Footer`, `Drawer.CloseButton` and all TypeScript types)
- **Category:** Overlays
- **Recipe Location:** `packages/core/theme/src/recipes/drawer/drawer.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/drawer/drawer.css`

### Purpose

`Drawer` is an accessible slide-over overlay panel anchored to any edge of the viewport (`start`, `end`, `top`, or `bottom`). It is ideal for contextual detail panels, filters, shopping carts, mobile navigation menus, and secondary forms where the user benefits from staying oriented to the underlying page. Built on `react-aria-components` (`DialogTrigger`, `ModalOverlay`, `Modal`, `Dialog`) for robust focus trapping, `Escape` dismissal, and screen-reader announcements.

> Use `@ideasui/modal` for centered dialogs and confirm prompts. Use `@ideasui/drawer` for edge-anchored slide-over panels.

Key Features:

- **Logical edge placement** — `start`, `end` (default), `top`, `bottom` (automatically flips `start`/`end` in RTL layouts!)
- **Size scale** — `xs`, `sm`, `md` (default), `lg`, `xl`, `full` (applies to width for `start`/`end` and height for `top`/`bottom`)
- **Backdrop styles** — `opaque`, `blur` (default), `transparent`
- **Scroll-lock without layout blink** — prevents background window scrolling while keeping the root scrollbar stable (consistent with `@ideasui/modal` pattern)
- **Keyboard & dismiss controls** — `Escape` key closing (`isKeyboardDismissDisabled`), backdrop click closing (`isDismissable`), optional close button (`showCloseButton`)
- **Scrollable body** — sticky header & footer with independently scrolling `Drawer.Body`
- **Smooth GPU slide transitions** — CSS `transform` slide-in/out respecting `@media (prefers-reduced-motion: reduce)`
- **Controlled & uncontrolled state** — supports `isOpen`/`onOpenChange`, `defaultOpen`, and `<Drawer.Trigger>`
- **Real IdeasUI OKLCH tokens** — `bg-surface`, `bg-surface-overlay`, `border-border-base`, `text-content-primary`, `text-content-secondary`, `outline-border-focus`
- **`'use client'` SSR-safe entrypoint**
- **Zero-violation `vitest-axe` accessibility testing**

---

## 2. Package Architecture & Directory Map

```
packages/components/drawer/
├── src/
│   ├── drawer.tsx                 ← Root Drawer (DialogTrigger / state) + dot-notation
│   ├── drawer-trigger.tsx         ← Trigger wrapper
│   ├── drawer-content.tsx         ← ModalOverlay + slide panel + Dialog
│   ├── drawer-header.tsx          ← Sticky top bar + optional close button
│   ├── drawer-title.tsx           ← Accessible dialog Heading (slot="title")
│   ├── drawer-description.tsx     ← Supporting subtitle
│   ├── drawer-body.tsx            ← Scrollable main panel region
│   ├── drawer-footer.tsx          ← Sticky bottom action bar
│   ├── drawer-close-button.tsx    ← Accessible dismiss button
│   ├── drawer-context.ts          ← DrawerContext + required hook
│   ├── drawer.types.ts            ← Full TypeScript interfaces with JSDoc
│   └── index.ts                   ← 'use client' barrel export
├── __tests__/
│   └── drawer.test.tsx            ← Vitest + RTL + vitest-axe
├── stories/
│   └── drawer.stories.tsx         ← Storybook stories (@storybook/react-vite)
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/drawer/
├── drawer.ts                      ← Tailwind Variants tv() slot recipe
├── drawer.css                     ← @layer components standalone BEM CSS
└── index.ts                       ← Recipe barrel export
```

### Dependency Flow

```
@ideasui/drawer → @ideasui/theme, @ideasui/utils
@ideasui/react  → @ideasui/drawer (re-export in master barrel)
```

---

## 3. Component Architecture

### Slot Map

| Sub-Component       | `data-slot`           | Default Element | Notes                                                    |
| ------------------- | --------------------- | --------------- | -------------------------------------------------------- |
| `Drawer`            | `drawer`              | (provider)      | Wraps React Aria `DialogTrigger` / controlled open state |
| Overlay             | `drawer-overlay`      | `<div>`         | Backdrop with `opaque`, `blur`, or `transparent` style   |
| `DrawerContent`     | `drawer-content`      | `<div>`         | Edge-anchored React Aria `Modal` + `Dialog` panel        |
| `DrawerHeader`      | `drawer-header`       | `<div>`         | Header bar aligned with `DrawerCloseButton`              |
| `DrawerTitle`       | `drawer-title`        | `<h2>`          | React Aria `Heading slot="title"` for `aria-labelledby`  |
| `DrawerDescription` | `drawer-description`  | `<p>`           | Supporting context text                                  |
| `DrawerBody`        | `drawer-body`         | `<div>`         | `flex-1 overflow-y-auto overscroll-contain`              |
| `DrawerFooter`      | `drawer-footer`       | `<div>`         | Bottom action row (`border-t border-border-base`)        |
| `DrawerCloseButton` | `drawer-close-button` | `<button>`      | Closes drawer (`aria-label="Close drawer"`)              |

### BEM Class Names

- `.ideasui-drawer__overlay`
- `.ideasui-drawer__overlay--opaque`, `.ideasui-drawer__overlay--blur`, `.ideasui-drawer__overlay--transparent`
- `.ideasui-drawer__content`
- `.ideasui-drawer__content--start`, `.ideasui-drawer__content--end`, `.ideasui-drawer__content--top`, `.ideasui-drawer__content--bottom`
- `.ideasui-drawer__content--xs`, `.ideasui-drawer__content--sm`, `.ideasui-drawer__content--md`, `.ideasui-drawer__content--lg`, `.ideasui-drawer__content--xl`, `.ideasui-drawer__content--full`
- `.ideasui-drawer__header`
- `.ideasui-drawer__title`
- `.ideasui-drawer__description`
- `.ideasui-drawer__body`
- `.ideasui-drawer__footer`
- `.ideasui-drawer__close-button`

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { Button, Drawer, InputField } from '@ideasui/react';

// 1. Uncontrolled with Trigger
<Drawer placement="end" size="md">
  <Drawer.Trigger>
    <Button>Open Filters</Button>
  </Drawer.Trigger>
  <Drawer.Content>
    <Drawer.Header>
      <Drawer.Title>Filter Results</Drawer.Title>
      <Drawer.Description>Refine the table by status and location.</Drawer.Description>
    </Drawer.Header>
    <Drawer.Body>
      <InputField label="Search" placeholder="Search by name..." />
    </Drawer.Body>
    <Drawer.Footer>
      <Drawer.CloseButton asChild>
        <Button variant="outline">Cancel</Button>
      </Drawer.CloseButton>
      <Button color="primary">Apply filters</Button>
    </Drawer.Footer>
  </Drawer.Content>
</Drawer>;

// 2. Controlled Mode
const [isOpen, setIsOpen] = useState(false);

<Drawer isOpen={isOpen} onOpenChange={setIsOpen} placement="start" size="sm">
  <Drawer.Content>
    <Drawer.Header>
      <Drawer.Title>Navigation</Drawer.Title>
    </Drawer.Header>
    <Drawer.Body>Menu items…</Drawer.Body>
  </Drawer.Content>
</Drawer>;
```

### TypeScript Definition (`drawer.types.ts`)

```tsx
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

/** Logical viewport edge where the drawer slides in. */
export type DrawerPlacement = 'start' | 'end' | 'top' | 'bottom';

/** Width (for start/end) or height (for top/bottom) preset. */
export type DrawerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

/** Backdrop overlay treatment. */
export type DrawerBackdrop = 'opaque' | 'blur' | 'transparent';

/** Slot class name overrides for Drawer sub-elements. */
export interface DrawerClassNames {
  readonly overlay?: string;
  readonly content?: string;
  readonly header?: string;
  readonly title?: string;
  readonly description?: string;
  readonly body?: string;
  readonly footer?: string;
  readonly closeButton?: string;
}

/** Props for the root `Drawer` component. */
export interface DrawerProps {
  /** Edge placement (logical `start`/`end` mirrors automatically in RTL). @default 'end' */
  readonly placement?: DrawerPlacement;
  /** Panel size preset. @default 'md' */
  readonly size?: DrawerSize;
  /** Backdrop visual treatment. @default 'blur' */
  readonly backdrop?: DrawerBackdrop;
  /** Controlled open state. */
  readonly isOpen?: boolean;
  /** Initial uncontrolled open state. @default false */
  readonly defaultOpen?: boolean;
  /** Called whenever open state changes. */
  readonly onOpenChange?: (isOpen: boolean) => void;
  /** Allows closing by clicking the backdrop overlay. @default true */
  readonly isDismissable?: boolean;
  /** Disables closing with the Escape key. @default false */
  readonly isKeyboardDismissDisabled?: boolean;
  /** Renders the default close button inside `DrawerHeader`. @default true */
  readonly showCloseButton?: boolean;
  /** Slot class name overrides. */
  readonly classNames?: DrawerClassNames;
  /** Drawer children (`Drawer.Trigger` + `Drawer.Content`). */
  readonly children: ReactNode;
}

/** Props for `DrawerTrigger`. */
export interface DrawerTriggerProps {
  readonly children: ReactNode;
}

/** Props for `DrawerContent`. */
export interface DrawerContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Accessible label fallback if no `DrawerTitle` is rendered. */
  readonly 'aria-label'?: string;
  readonly children?: ReactNode;
}

/** Props for `DrawerHeader`. */
export type DrawerHeaderProps = HTMLAttributes<HTMLDivElement>;

/** Props for `DrawerTitle`. */
export type DrawerTitleProps = HTMLAttributes<HTMLHeadingElement>;

/** Props for `DrawerDescription`. */
export type DrawerDescriptionProps = HTMLAttributes<HTMLParagraphElement>;

/** Props for `DrawerBody`. */
export type DrawerBodyProps = HTMLAttributes<HTMLDivElement>;

/** Props for `DrawerFooter`. */
export type DrawerFooterProps = HTMLAttributes<HTMLDivElement>;

/** Props for `DrawerCloseButton`. */
export interface DrawerCloseButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible label announced by screen readers. @default 'Close drawer' */
  readonly 'aria-label'?: string;
}
```

### Default Behavior Rules

- **Logical edges:** `placement="start"` anchors to `inset-inline-start: 0` (left in LTR, right in RTL); `placement="end"` anchors to `inset-inline-end: 0` (right in LTR, left in RTL).
- **Focus management:** Focus moves into the drawer on open, traps within the panel while open, and returns to the trigger element on close.
- **No scrollbar blink:** Window scroll lock uses `wheel`/`touchmove` interception outside scrollable descendants (matching `@ideasui/modal`) rather than hiding the root scrollbar.
- **Safe-area padding:** Bottom/top/side drawers account for mobile viewport height (`dvh`) and `env(safe-area-inset-*)`.

---

## 5. Accessibility Requirements (WCAG 2.1 AA)

- Uses `react-aria-components` `DialogTrigger`, `ModalOverlay`, `Modal`, `Dialog`, and `Heading` for `role="dialog"` and `aria-modal="true"`
- Full focus trap while open and guaranteed focus restoration to trigger on dismiss
- Supports `Escape` key dismissal unless `isKeyboardDismissDisabled` is set
- `DrawerTitle` links via `aria-labelledby`; `DrawerContent` accepts `aria-label` when headerless
- Visible focus ring (`data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2 data-[focus-visible]:outline-border-focus`) on close button and interactive elements
- Logical CSS properties ensure full RTL mirroring for `start`/`end` slide direction and borders
- Respects `@media (prefers-reduced-motion: reduce)` (instant fade instead of slide transition)
- Must pass `vitest-axe` with **zero violations** (open state across placements, header/body/footer, close button)

---

## 6. Docs Showcases (`apps/docs/showcase/drawer/`)

| Demo Key            | File                    | Description                                              |
| ------------------- | ----------------------- | -------------------------------------------------------- |
| `drawer-default`    | `drawer/default.tsx`    | Basic right (`end`) drawer with header, body, and footer |
| `drawer-placements` | `drawer/placements.tsx` | `start`, `end`, `top`, and `bottom` slide directions     |
| `drawer-sizes`      | `drawer/sizes.tsx`      | `xs`, `sm`, `md`, `lg`, `xl`, and `full` presets         |
| `drawer-backdrop`   | `drawer/backdrop.tsx`   | `opaque`, `blur`, and `transparent` backdrop modes       |
| `drawer-controlled` | `drawer/controlled.tsx` | Controlled state via `isOpen` / `onOpenChange`           |
| `drawer-form`       | `drawer/form.tsx`       | Edit profile / filter form composed with `InputField`    |
| `drawer-scrollable` | `drawer/scrollable.tsx` | Sticky header/footer with long scrollable `Drawer.Body`  |
| `drawer-rtl`        | `drawer/rtl.tsx`        | Mandatory RTL layout check with `dir="rtl"` mirroring    |

---

## 7. Definition of Done Checklist

Follow [COMPONENT_CHECKLIST.md](../docs/COMPONENT_CHECKLIST.md):

- [ ] Package created at `packages/components/drawer/` with `'use client';` in `src/index.ts` and `tsup.config.ts` banner
- [ ] Compound dot-notation + named exports (`Drawer.Trigger`, `Drawer.Content`, `Drawer.Header`, `Drawer.Title`, `Drawer.Description`, `Drawer.Body`, `Drawer.Footer`, `Drawer.CloseButton`)
- [ ] Explicit `displayName` set (`IdeasUI.Drawer`, `IdeasUI.DrawerTrigger`, `IdeasUI.DrawerContent`, `IdeasUI.DrawerHeader`, `IdeasUI.DrawerTitle`, `IdeasUI.DrawerDescription`, `IdeasUI.DrawerBody`, `IdeasUI.DrawerFooter`, `IdeasUI.DrawerCloseButton`)
- [ ] `React.forwardRef` + `useMemo` recipe/context memoization + `data-slot="*"` on every slot
- [ ] Added to `packages/core/react/package.json` + `src/index.ts` and linked via `pnpm install --offline`
- [ ] Recipe & `@layer components` CSS created at `packages/core/theme/src/recipes/drawer/` and imported in `recipes/index.ts` + `recipes/index.css`
- [ ] Semantic OKLCH tokens only (no raw Tailwind palette colors, no `dark:` prefix) + logical RTL properties
- [ ] Registered in `scripts/props-extractor/props-extractor.config.mjs` and extracted via `pnpm extract:props`
- [ ] Registered in `meta.json`, `components/index.mdx`, `components-registry.ts`, `apps/docs/components/mdx/thumbnails/`, `components-bem.ts`, and `showcase/index.ts`
- [ ] All showcases created in `apps/docs/showcase/drawer/` including mandatory `rtl.tsx`
- [ ] MDX page created at `apps/docs/content/react/components/(overlays)/drawer.mdx` with `<QuickNav>`, `<Preview>`, `## Accessibility`, `## Standalone CSS`, `### BEM CSS Classes`, and `<APIReferenceViewer componentName="drawer" />`
- [ ] Storybook stories created using `@storybook/react-vite`
- [ ] Builds (`@ideasui/theme`, `@ideasui/drawer`, `@ideasui/styles`, `@ideasui/react`), `eslint --max-warnings=0`, typecheck, and `vitest-axe` pass cleanly
