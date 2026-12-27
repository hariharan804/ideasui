# Modal Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `Modal` + `ModalTrigger` + `ModalBackdrop` + `ModalContent` + `ModalHeader` + `ModalTitle` + `ModalDescription` + `ModalBody` + `ModalFooter` + `ModalCloseButton` (Compound + Single Component Shorthand)
- **Package:** `@ideasui/modal`
- **Directory:** `packages/components/modal/`
- **Primary Exports:** `Modal`, `ModalTrigger`, `ModalBackdrop`, `ModalContent`, `ModalHeader`, `ModalTitle`, `ModalDescription`, `ModalBody`, `ModalFooter`, `ModalCloseButton` (plus dot-notation `Modal.Trigger`, `Modal.Backdrop`, `Modal.Content`, `Modal.Header`, `Modal.Title`, `Modal.Description`, `Modal.Body`, `Modal.Footer`, `Modal.CloseButton`)
- **Category:** Overlays & Floating
- **Recipe Location:** `packages/core/theme/src/recipes/modal/modal.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/modal/modal.css`

### Purpose

`Modal` displays critical content, confirmation dialogs, or focused workflows in a layer above the page while trapping keyboard focus and blocking background interaction. It reuses **`@ideasui/overlay`** (`OverlayPortal`, `OverlayBackdrop`, `OverlaySurface`, `OVERLAY_Z_INDEX.modal = 70`) and React Aria `ModalOverlay` / `Modal` / `Dialog` for full WCAG 2.1 AA compliance, smooth entrance/exit animations, scroll containment, and both **Single Component (Shorthand)** and **Compound** APIs.

Key Features:

- **Built on `@ideasui/overlay`** — zero duplicated portal, backdrop, z-index, or surface code
- **Compound + Single Component (Shorthand) APIs** — pass `title`, `description`, `footer`, `isOpen`, `onOpenChange` directly to `<Modal />` **or** compose `<Modal.Header>`, `<Modal.Body>`, `<Modal.Footer>` manually
- **Controlled & uncontrolled** — `isOpen` + `onOpenChange` or `defaultOpen` (and `Modal.Trigger`)
- **Size scale** — `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `full`
- **Placement** — `center` (default), `top`, `bottom`
- **Backdrop variants** — `opaque`, `blur`, `transparent`
- **Scroll behavior** — `inside` (scrollable body, pinned header/footer) or `outside` (overlay scrolls)
- **Dismiss controls** — `isDismissable` (outside click), `isKeyboardDismissDisabled` (Escape), `hideCloseButton`
- **Accessibility** — focus trap, focus restoration on close, `role="dialog"` / `role="alertdialog"`, `aria-modal="true"`, `aria-labelledby`, `aria-describedby`
- **Real IdeasUI OKLCH tokens** — `bg-surface-overlay`, `border-border-base`, `text-content-primary`, `text-content-secondary`, `data-[focus-visible]:outline-border-focus`
- **`'use client'` SSR-safe entrypoint**
- **Zero-violation `vitest-axe` accessibility testing**

---

## 2. Package Architecture & Directory Map

```
packages/components/modal/
├── src/
│   ├── modal.tsx                 ← Root Modal + shorthand rendering + dot-notation attachments
│   ├── modal-trigger.tsx         ← Trigger wrapper (React Aria DialogTrigger)
│   ├── modal-backdrop.tsx        ← Reuses @ideasui/overlay OverlayBackdrop
│   ├── modal-content.tsx         ← Reuses @ideasui/overlay OverlaySurface inside AriaModal
│   ├── modal-header.tsx          ← Header slot (title + description + optional divider)
│   ├── modal-title.tsx           ← Semantic heading (aria-labelledby)
│   ├── modal-description.tsx     ← Accessible description (aria-describedby)
│   ├── modal-body.tsx            ← Scrollable body region
│   ├── modal-footer.tsx          ← Action bar slot (justify start/center/end/between)
│   ├── modal-close-button.tsx    ← Accessible close button (aria-label="Close")
│   ├── modal-context.ts          ← ModalContext + required hook
│   ├── modal.types.ts            ← Full TypeScript interfaces with JSDoc
│   └── index.ts                  ← 'use client' barrel export
├── __tests__/
│   └── modal.test.tsx            ← Vitest + RTL + vitest-axe
├── stories/
│   └── modal.stories.tsx         ← Storybook stories (@storybook/react-vite)
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/modal/
├── modal.ts                      ← Tailwind Variants tv() slot recipe
├── modal.css                     ← @layer components standalone BEM CSS
└── index.ts                      ← Recipe barrel export
```

### Dependency Flow

```
@ideasui/modal → @ideasui/overlay, @ideasui/theme, @ideasui/utils, react-aria-components
@ideasui/react → @ideasui/modal (re-export in master barrel)
```

---

## 3. Component Architecture

### Slot Map

| Sub-Component      | `data-slot`          | Default Element | Notes                               |
| ------------------ | -------------------- | --------------- | ----------------------------------- |
| `Modal`            | `modal`              | `<div>`         | Root `ModalOverlay` (`z-[70]`)      |
| `ModalBackdrop`    | `overlay-backdrop`   | `<div>`         | Reused from `@ideasui/overlay`      |
| `ModalContent`     | `modal-content`      | `<section>`     | `role="dialog"` / `"alertdialog"`   |
| `ModalHeader`      | `modal-header`       | `<div>`         | Top heading container               |
| `ModalTitle`       | `modal-title`        | `<h2>`          | Auto-linked via `aria-labelledby`   |
| `ModalDescription` | `modal-description`  | `<p>`           | Auto-linked via `aria-describedby`  |
| `ModalBody`        | `modal-body`         | `<div>`         | Scrollable main content             |
| `ModalFooter`      | `modal-footer`       | `<div>`         | Bottom action buttons               |
| `ModalCloseButton` | `modal-close-button` | `<button>`      | Closes modal (`aria-label="Close"`) |

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { Button, Modal } from '@ideasui/react';

// 1. Single Component (Shorthand)
<Modal
  isOpen={isOpen}
  onOpenChange={setIsOpen}
  size="md"
  backdrop="blur"
  title="Delete project?"
  description="This action cannot be undone and removes all associated data."
  footer={
    <>
      <Button variant="ghost" onPress={() => setIsOpen(false)}>
        Cancel
      </Button>
      <Button color="danger" variant="solid" onPress={handleDelete}>
        Delete
      </Button>
    </>
  }
>
  All deployments, tokens, and analytics will be permanently deleted.
</Modal>

// 2. Compound API (Full Control)
<Modal isOpen={isOpen} onOpenChange={setIsOpen} size="lg" scrollBehavior="inside">
  <Modal.Header hasDivider>
    <Modal.Title>Terms of Service</Modal.Title>
    <Modal.Description>Last updated December 2026</Modal.Description>
  </Modal.Header>
  <Modal.Body>
    <p>Scrollable legal content...</p>
  </Modal.Body>
  <Modal.Footer hasDivider justify="end">
    <Button variant="outline" onPress={() => setIsOpen(false)}>
      Decline
    </Button>
    <Button variant="solid" onPress={() => setIsOpen(false)}>
      Accept
    </Button>
  </Modal.Footer>
</Modal>
```

### TypeScript Definition (`modal.types.ts`)

```tsx
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

export type ModalSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
export type ModalPlacement = 'center' | 'top' | 'bottom';
export type ModalBackdropVariant = 'opaque' | 'blur' | 'transparent';
export type ModalScrollBehavior = 'inside' | 'outside';
export type ModalRole = 'dialog' | 'alertdialog';
export type ModalFooterJustify = 'start' | 'center' | 'end' | 'between';

export interface ModalClassNames {
  readonly backdrop?: string;
  readonly wrapper?: string;
  readonly content?: string;
  readonly header?: string;
  readonly title?: string;
  readonly description?: string;
  readonly body?: string;
  readonly footer?: string;
  readonly closeButton?: string;
}

export interface ModalProps {
  /** Controlled open state. */
  readonly isOpen?: boolean;
  /** Uncontrolled initial open state. @default false */
  readonly defaultOpen?: boolean;
  /** Fired when open state changes. */
  readonly onOpenChange?: (isOpen: boolean) => void;
  /** Modal width preset. @default 'md' */
  readonly size?: ModalSize;
  /** Vertical positioning in viewport. @default 'center' */
  readonly placement?: ModalPlacement;
  /** Backdrop style. @default 'opaque' */
  readonly backdrop?: ModalBackdropVariant;
  /** Scroll container mode. @default 'inside' */
  readonly scrollBehavior?: ModalScrollBehavior;
  /** ARIA role (`'alertdialog'` for destructive confirmations). @default 'dialog' */
  readonly role?: ModalRole;
  /** Closes when clicking backdrop outside modal. @default true */
  readonly isDismissable?: boolean;
  /** Prevents Escape key from closing modal. @default false */
  readonly isKeyboardDismissDisabled?: boolean;
  /** Hides top-right close button. @default false */
  readonly hideCloseButton?: boolean;
  /** Shorthand modal title rendered in `ModalHeader > ModalTitle`. */
  readonly title?: ReactNode;
  /** Shorthand description rendered in `ModalHeader > ModalDescription`. */
  readonly description?: ReactNode;
  /** Shorthand footer actions rendered in `ModalFooter`. */
  readonly footer?: ReactNode;
  /** Slot class overrides. */
  readonly classNames?: ModalClassNames;
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly children?: ReactNode;
}
```

---

## 5. Animation & Stacking Rules

- **Layering:** Uses `OVERLAY_Z_INDEX.modal` (`70`) from `@ideasui/overlay` so a `SelectPopover` (`50`), `Tooltip` (`80`), or `Toast` (`90`) behaves predictably alongside modals.
- **Animations:** Entrance/exit uses `opacity` + `transform: scale(0.96) translateY(8px)` → `scale(1) translateY(0)` (never mixing CSS `transform:` with Tailwind v4 `scale-*` / `translate-*` utilities).
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` suppresses both backdrop fade and dialog scale transitions.
- **Nested overlays:** Popovers and tooltips opened inside a modal render cleanly above `z-[70]`.

---

## 6. Accessibility Requirements (WCAG 2.1 AA)

- Built on React Aria `ModalOverlay` + `Modal` + `Dialog`
- Automatic **focus trap** inside the open modal and **focus restoration** to the trigger button on close
- Background content marked inert / `aria-hidden` while open
- Supports `role="dialog"` (default) and `role="alertdialog"` (destructive confirmations)
- `Escape` closes the modal unless `isKeyboardDismissDisabled` is `true`
- Close button includes explicit `aria-label="Close"` and `data-[focus-visible]` ring
- Must pass `vitest-axe` with **zero violations** (open, alertdialog, with form controls)

---

## 7. Docs Showcases (`apps/docs/showcase/modal/`)

| Demo Key          | File                  | Description                                         |
| ----------------- | --------------------- | --------------------------------------------------- |
| `modal-default`   | `modal/default.tsx`   | Basic compound modal with trigger button            |
| `modal-shorthand` | `modal/shorthand.tsx` | Single Component (Shorthand) using `title`/`footer` |
| `modal-sizes`     | `modal/sizes.tsx`     | `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `full`         |
| `modal-backdrop`  | `modal/backdrop.tsx`  | `opaque`, `blur`, and `transparent` backdrops       |
| `modal-placement` | `modal/placement.tsx` | `center`, `top`, and `bottom`                       |
| `modal-scroll`    | `modal/scroll.tsx`    | `inside` vs `outside` scroll behavior               |
| `modal-alert`     | `modal/alert.tsx`     | Destructive confirmation (`role="alertdialog"`)     |
| `modal-form`      | `modal/form.tsx`      | Modal containing `InputField` and `Select`          |

---

## 8. Definition of Done Checklist

Follow [COMPONENT_CHECKLIST.md](../docs/COMPONENT_CHECKLIST.md):

- [ ] Package created at `packages/components/modal/` with `'use client';` in `src/index.ts`
- [ ] Reuses `@ideasui/overlay` (`OverlayBackdrop`, `OverlaySurface`, `OVERLAY_Z_INDEX`) via `workspace:*`
- [ ] Compound dot-notation + named exports + **Single Component (Shorthand)** (`title`, `description`, `footer`)
- [ ] Added to `packages/core/react/package.json` + `src/index.ts` and linked via `pnpm install --offline`
- [ ] Recipe & `@layer components` CSS created at `packages/core/theme/src/recipes/modal/` and imported in `recipes/index.css`
- [ ] Registered in `scripts/props-extractor/props-extractor.config.mjs` and extracted via `pnpm extract:props`
- [ ] Registered in `meta.json`, `components/index.mdx`, `components-registry.ts`, `thumbnail-previews.tsx`, `components-bem.ts`, and `showcase/index.ts`
- [ ] MDX page created at `apps/docs/content/react/components/(overlays)/modal.mdx`
- [ ] Storybook stories created using `@storybook/react-vite`
- [ ] Builds (`@ideasui/theme`, `@ideasui/modal`, `@ideasui/styles`, `@ideasui/react`), `eslint --max-warnings=0`, typecheck, and `vitest-axe` pass cleanly
