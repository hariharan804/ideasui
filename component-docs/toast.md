# Toast Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `Toaster` + `toast` imperative controller (plus internal `ToastItemView` slot component)
- **Package:** `@ideasui/toast`
- **Directory:** `packages/components/toast/`
- **Primary Exports:** `Toaster`, `toast` (with `toast.success`, `toast.info`, `toast.warning`, `toast.error`, `toast.loading`, `toast.promise`, `toast.custom`, `toast.dismiss`) and all TypeScript types
- **Category:** Overlays (or Feedback — grouped under **Overlays** in `meta.json` / `components/index.mdx`)
- **Recipe Location:** `packages/core/theme/src/recipes/toast/toast.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/toast/toast.css`

### Purpose

`Toast` delivers non-blocking, stacked, ephemeral notifications inspired by **Sonner** — with a zero-boilerplate imperative API (`toast('Event has been created')`), a single `<Toaster />` root mount, swipe-to-dismiss gestures that adapt to viewport position, hover-to-expand stacking, `richColors` semantic styling, `toast.promise` lifecycle transitions, and full IdeasUI OKLCH theme integration.

> For persistent inline feedback messages anchored inside page content, use `@ideasui/alert`. Use `@ideasui/toast` for transient asynchronous notifications.

Key Features:

- **Zero-provider Sonner-style API** — mount `<Toaster />` once at the root of your app and call `toast(...)` from anywhere (components, event handlers, utilities, API interceptors)
- **All notification types** — `default`, `success`, `info`, `warning`, `error`, `loading`, `promise`, and `custom`
- **6 viewport positions** — `top-left`, `top-center`, `top-right`, `bottom-left`, `bottom-center`, `bottom-right` (default)
- **Smart stacking & expand** — collapses into a stacked deck by default (`expand={false}`), expands smoothly on hover/focus or always expanded with `expand={true}`, capped by `visibleToasts`
- **Adaptive swipe-to-dismiss** — pointer swipe direction adapts automatically to `position` (right for `*-right`, left for `*-left`, up for `top-center`, down for `bottom-center`; flips cleanly in RTL)
- **Rich colors & invert** — opt-in `richColors` for vibrant semantic OKLCH surfaces and `invert` for high-contrast opposite surface mode
- **Action & cancel buttons** — supports declarative `{ label, onClick }` objects or custom `ReactNode` with `actionButtonStyle` / `cancelButtonStyle`
- **Multi-toaster targeting** — assign `id` on `<Toaster id="global" />` and target specific stacks via `toast('Saved', { toasterId: 'global' })`
- **Pause timer on hover / blur** — auto-dismiss countdown pauses while hovering/focusing the stack or when the browser tab is hidden
- **Accessible by default** — `<section aria-label={containerAriaLabel} aria-live="polite" tabIndex={-1}>` with `role="status"` / `role="alert"` per toast and keyboard dismiss (`Alt+T` focus shortcut optional)
- **Real IdeasUI OKLCH tokens** — `bg-surface`, `bg-surface-overlay`, `bg-success-subtle`, `bg-warning-subtle`, `bg-danger-subtle`, `bg-info-subtle`, `border-border-base`, `text-content-primary`, `text-content-secondary`, `outline-border-focus`
- **`'use client'` SSR-safe entrypoint**
- **Zero-violation `vitest-axe` accessibility testing**

---

## 2. Package Architecture & Directory Map

```
packages/components/toast/
├── src/
│   ├── toaster.tsx               ← Root <Toaster /> container, stacking, hover-expand, portal
│   ├── toast-store.ts            ← Framework-agnostic pub/sub store + `toast` API methods
│   ├── toast-item.tsx            ← Individual toast card with swipe gestures, timers, actions
│   ├── toast-icons.tsx           ← Default inline SVG icons (success, info, warning, error, loading, close)
│   ├── toast.types.ts            ← Full TypeScript interfaces with JSDoc
│   └── index.ts                  ← 'use client' barrel export (`Toaster`, `toast`, types)
├── __tests__/
│   └── toast.test.tsx            ← Vitest + RTL + vitest-axe
├── stories/
│   └── toast.stories.tsx         ← Storybook stories (@storybook/react-vite)
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/toast/
├── toast.ts                      ← Tailwind Variants tv() slot recipe
├── toast.css                     ← @layer components standalone BEM CSS (stacking + swipe vars)
└── index.ts                      ← Recipe barrel export
```

### Dependency Flow

```
@ideasui/toast → @ideasui/theme, @ideasui/utils
@ideasui/react → @ideasui/toast (re-export in master barrel)
```

> `@ideasui/toast` uses a lightweight module-level store (`toast-store.ts`) with **zero external runtime dependencies** (no React Context required for callers of `toast()`).

---

## 3. Component Architecture

### Slot Map

| Element / Slot | `data-slot`          | Default Element | Notes                                                                            |
| -------------- | -------------------- | --------------- | -------------------------------------------------------------------------------- |
| Toaster region | `toaster`            | `<section>`     | `aria-label={containerAriaLabel}` (default `'Notifications'`)                    |
| Toast list     | `toast-list`         | `<ol>`          | Fixed-position stack per `position` (`data-position`, `data-expanded`)           |
| Toast item     | `toast`              | `<li>`          | `role="status"` / `role="alert"`, `data-type`, `data-rich-colors`, `data-invert` |
| Icon           | `toast-icon`         | `<span>`        | Leading status/loading/custom icon (`aria-hidden="true"`)                        |
| Content        | `toast-content`      | `<div>`         | Title + optional description column                                              |
| Title          | `toast-title`        | `<div>`         | Primary message (`font-medium`)                                                  |
| Description    | `toast-description`  | `<div>`         | Secondary copy (`text-content-secondary`)                                        |
| Action button  | `toast-action`       | `<button>`      | Primary action trigger (supports `actionButtonStyle`)                            |
| Cancel button  | `toast-cancel`       | `<button>`      | Secondary cancel trigger (supports `cancelButtonStyle`)                          |
| Close button   | `toast-close-button` | `<button>`      | Optional dismiss button (`aria-label="Close toast"`)                             |

### BEM Class Names

- `.ideasui-toaster`
- `.ideasui-toaster--top-left`, `.ideasui-toaster--top-center`, `.ideasui-toaster--top-right`
- `.ideasui-toaster--bottom-left`, `.ideasui-toaster--bottom-center`, `.ideasui-toaster--bottom-right`
- `.ideasui-toast`
- `.ideasui-toast--default`, `.ideasui-toast--success`, `.ideasui-toast--info`, `.ideasui-toast--warning`, `.ideasui-toast--error`, `.ideasui-toast--loading`
- `.ideasui-toast--rich-colors`
- `.ideasui-toast--invert`
- `.ideasui-toast--expanded`
- `.ideasui-toast__icon`
- `.ideasui-toast__content`
- `.ideasui-toast__title`
- `.ideasui-toast__description`
- `.ideasui-toast__actions`
- `.ideasui-toast__action`
- `.ideasui-toast__cancel`
- `.ideasui-toast__close-button`

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { Button, Toaster, toast } from '@ideasui/react';

// 1. Mount once at app root
export function App() {
  return (
    <div>
      <Toaster position="bottom-right" richColors />
      <Button onClick={() => toast('Event has been created')}>Give me a toast</Button>
    </div>
  );
}

// 2. Types & Options
toast.success('Event has been created', {
  description: 'Monday, January 3rd at 6:00pm',
  duration: 4000,
  closeButton: true,
});

toast.error('Upload failed', {
  description: 'File exceeds the 5 MB limit.',
  action: {
    label: 'Retry',
    onClick: () => retryUpload(),
  },
  cancel: {
    label: 'Dismiss',
    onClick: () => {},
  },
  onDismiss: (t) => console.log('Dismissed:', t.id),
  onAutoClose: (t) => console.log('Auto-closed:', t.id),
});

// 3. Promise Lifecycle
toast.promise(saveChanges(), {
  loading: 'Saving changes...',
  success: (data) => `Saved ${data.count} items`,
  error: 'Could not save changes.',
});

// 4. Custom Action / Cancel Styles & Multi-Toaster
toast('Draft saved', {
  toasterId: 'editor',
  position: 'top-center',
  invert: true,
  dismissible: true,
  testId: 'draft-saved-toast',
  action: <Button size="sm">View</Button>,
  actionButtonStyle: { fontWeight: 600 },
  cancelButtonStyle: { opacity: 0.8 },
});

// 5. Programmatic Dismiss
const id = toast.loading('Syncing workspace...');
toast.dismiss(id); // dismiss single
toast.dismiss(); // dismiss all
```

### TypeScript Definition (`toast.types.ts`)

```tsx
import type { CSSProperties, MouseEvent, ReactNode } from 'react';

/** Semantic toast notification variant. */
export type ToastType = 'default' | 'success' | 'info' | 'warning' | 'error' | 'loading';

/** Viewport position for the toaster stack. */
export type ToastPosition =
  'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';

/** Text/layout direction override. */
export type ToastDir = 'ltr' | 'rtl' | 'auto';

/** Declarative action or cancel button definition. */
export interface ToastAction {
  /** Visible button label. */
  readonly label: ReactNode;
  /** Click handler invoked when button is pressed. */
  readonly onClick: (event: MouseEvent<HTMLButtonElement>) => void;
}

/** Slot class name overrides for toast elements. */
export interface ToastClassNames {
  readonly toaster?: string;
  readonly list?: string;
  readonly toast?: string;
  readonly icon?: string;
  readonly content?: string;
  readonly title?: string;
  readonly description?: string;
  readonly action?: string;
  readonly cancel?: string;
  readonly closeButton?: string;
}

/** Custom default icons per toast type. */
export interface ToastIcons {
  readonly success?: ReactNode;
  readonly info?: ReactNode;
  readonly warning?: ReactNode;
  readonly error?: ReactNode;
  readonly loading?: ReactNode;
  readonly close?: ReactNode;
}

/** Internal normalized toast record stored in `toast-store.ts`. */
export interface ToastItem extends ToastOptions {
  readonly id: string | number;
  readonly type: ToastType;
  readonly title?: ReactNode;
  readonly jsx?: ReactNode;
  readonly createdAt: number;
}

/** Per-toast configuration options passed as second argument to `toast(...)`. */
export interface ToastOptions {
  /** Toast identifier (used for updating or dismissing a specific toast). */
  readonly id?: string | number;
  /** Secondary descriptive content below the title. */
  readonly description?: ReactNode;
  /** Displays a close button on the toast. @default false */
  readonly closeButton?: boolean;
  /** Inverts foreground/background contrast tokens. @default false */
  readonly invert?: boolean;
  /** Auto-dismiss timeout in milliseconds (`Infinity` disables). @default 4000 */
  readonly duration?: number;
  /** Viewport position override for this toast. @default 'bottom-right' */
  readonly position?: ToastPosition;
  /** Whether the user can dismiss via swipe or close button. @default true */
  readonly dismissible?: boolean;
  /** Custom leading icon overriding the type default. */
  readonly icon?: ReactNode;
  /** Primary action button config or custom ReactNode. */
  readonly action?: ToastAction | ReactNode;
  /** Secondary cancel button config or custom ReactNode. */
  readonly cancel?: ToastAction | ReactNode;
  /** Inline styles applied to the action button. @default {} */
  readonly actionButtonStyle?: CSSProperties;
  /** Inline styles applied to the cancel button. @default {} */
  readonly cancelButtonStyle?: CSSProperties;
  /** Optional `data-testid` attribute forwarded to the toast element. */
  readonly testId?: string;
  /** Targets a specific `<Toaster id="..." />` instance. */
  readonly toasterId?: string;
  /** Fired when dismissed manually by close button, swipe, or `toast.dismiss()`. */
  readonly onDismiss?: (toast: ToastItem) => void;
  /** Fired when dismissed automatically after `duration` elapses. */
  readonly onAutoClose?: (toast: ToastItem) => void;
  /** Slot class name overrides. */
  readonly classNames?: ToastClassNames;
}

/** Options accepted by `toast.promise(promise, data)`. */
export interface ToastPromiseOptions<T> {
  readonly loading: ReactNode;
  readonly success: ReactNode | ((data: T) => ReactNode);
  readonly error: ReactNode | ((error: unknown) => ReactNode);
  readonly description?: ReactNode | ((data: T) => ReactNode);
  readonly finally?: () => void;
}

/** Props for the root `<Toaster />` container component. */
export interface ToasterProps {
  /** Optional instance id to pair with `toasterId` in `toast()`. */
  readonly id?: string;
  /** Default stack position on screen. @default 'bottom-right' */
  readonly position?: ToastPosition;
  /** Always expand stacked toasts instead of collapsing. @default false */
  readonly expand?: boolean;
  /** Maximum number of visible stacked toasts. @default 3 */
  readonly visibleToasts?: number;
  /** Uses semantic OKLCH colored backgrounds for status toasts. @default false */
  readonly richColors?: boolean;
  /** Shows a close button on all toasts by default. @default false */
  readonly closeButton?: boolean;
  /** Inverts toast foreground/background polarity by default. @default false */
  readonly invert?: boolean;
  /** Default auto-dismiss duration in milliseconds. @default 4000 */
  readonly duration?: number;
  /** Vertical gap (in px) between expanded toasts. @default 14 */
  readonly gap?: number;
  /** Distance from viewport edges (px or CSS length). @default '24px' */
  readonly offset?: string | number;
  /** Writing direction override. @default 'auto' */
  readonly dir?: ToastDir;
  /** Accessible region label for screen readers. @default 'Notifications' */
  readonly containerAriaLabel?: string;
  /** Default options merged into every toast rendered by this toaster. */
  readonly toastOptions?: Partial<ToastOptions>;
  /** Custom default status icons. */
  readonly icons?: ToastIcons;
  /** Slot class name overrides. */
  readonly classNames?: ToastClassNames;
}

/** Callable imperative `toast` controller with typed helpers. */
export interface ToastFunction {
  (message: ReactNode, options?: ToastOptions): string | number;
  success: (message: ReactNode, options?: ToastOptions) => string | number;
  info: (message: ReactNode, options?: ToastOptions) => string | number;
  warning: (message: ReactNode, options?: ToastOptions) => string | number;
  error: (message: ReactNode, options?: ToastOptions) => string | number;
  loading: (message: ReactNode, options?: ToastOptions) => string | number;
  promise: <T>(
    promise: Promise<T> | (() => Promise<T>),
    options: ToastPromiseOptions<T>,
  ) => Promise<T>;
  custom: (jsx: (id: string | number) => ReactNode, options?: ToastOptions) => string | number;
  dismiss: (id?: string | number) => string | number | undefined;
}
```

### Default Props Summary

| Prop                 | Type                       | Default           |
| -------------------- | -------------------------- | ----------------- |
| `description`        | `ReactNode`                | `-`               |
| `closeButton`        | `boolean`                  | `false`           |
| `invert`             | `boolean`                  | `false`           |
| `duration`           | `number`                   | `4000`            |
| `position`           | `ToastPosition`            | `'bottom-right'`  |
| `dismissible`        | `boolean`                  | `true`            |
| `icon`               | `ReactNode`                | `-`               |
| `action`             | `ToastAction \| ReactNode` | `-`               |
| `cancel`             | `ToastAction \| ReactNode` | `-`               |
| `id`                 | `string \| number`         | auto-generated    |
| `testId`             | `string`                   | `-`               |
| `toasterId`          | `string`                   | `-`               |
| `onDismiss`          | `(toast) => void`          | `-`               |
| `onAutoClose`        | `(toast) => void`          | `-`               |
| `containerAriaLabel` | `string`                   | `'Notifications'` |
| `actionButtonStyle`  | `CSSProperties`            | `{}`              |
| `cancelButtonStyle`  | `CSSProperties`            | `{}`              |
| `expand`             | `boolean`                  | `false`           |
| `visibleToasts`      | `number`                   | `3`               |
| `richColors`         | `boolean`                  | `false`           |

### Default Behavior Rules

- **Deduplication & updates:** Calling `toast('Updating...', { id: 'sync' })` followed by `toast.success('Synced!', { id: 'sync' })` updates the existing toast in place and resets its auto-dismiss timer.
- **Swipe direction by position:** `*-right` → swipe right (`+X`), `*-left` → swipe left (`-X`), `top-center` → swipe up (`-Y`), `bottom-center` → swipe down (`+Y`). Disabled when `dismissible={false}`.
- **Timer lifecycle:** `loading` toasts default to `duration: Infinity` until updated or dismissed. Hovering or focusing the toaster pauses all active timers and resumes remaining time on leave.
- **RTL handling:** Respects `dir` prop or nearest `[dir="rtl"]` ancestor; flips horizontal swipe threshold and inline alignment using logical CSS properties.

---

## 5. Accessibility Requirements (WCAG 2.1 AA)

- Region wrapper renders `<section aria-label={containerAriaLabel} aria-live="polite" aria-relevant="additions text" aria-atomic="false" tabIndex={-1}>`
- Error and warning toasts expose `role="alert"` (`aria-live="assertive"`); default/info/success/loading expose `role="status"` (`aria-live="polite"`)
- Status and loading icons render with `aria-hidden="true"` so screen readers announce only meaningful message text
- Close buttons render native `<button type="button" aria-label="Close toast">` with crisp `data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2 data-[focus-visible]:outline-border-focus`
- Auto-dismiss pauses on pointer hover, keyboard focus, and `document.visibilitychange` (`hidden`)
- WCAG 2.1 AA contrast (`>= 4.5:1`) across default, `richColors`, and `invert` modes via OKLCH semantic tokens
- Respects `@media (prefers-reduced-motion: reduce)` (uses short opacity fade instead of slide/scale transforms)
- Must pass `vitest-axe` with **zero violations** (empty toaster, stacked toasts, `richColors`, `invert`, with action/cancel, and close button)

---

## 6. Docs Showcases (`apps/docs/showcase/toast/`)

| Demo Key            | File                    | Description                                                     |
| ------------------- | ----------------------- | --------------------------------------------------------------- |
| `toast-default`     | `toast/default.tsx`     | Basic `toast('Event has been created')` with description        |
| `toast-types`       | `toast/types.tsx`       | `default`, `success`, `info`, `warning`, `error`, and `loading` |
| `toast-rich-colors` | `toast/rich-colors.tsx` | `<Toaster richColors />` semantic OKLCH colored statuses        |
| `toast-positions`   | `toast/positions.tsx`   | All 6 viewport positions with adaptive swipe direction          |
| `toast-expand`      | `toast/expand.tsx`      | Stacked vs `expand={true}` and custom `visibleToasts`           |
| `toast-actions`     | `toast/actions.tsx`     | `action`, `cancel`, `actionButtonStyle`, `cancelButtonStyle`    |
| `toast-promise`     | `toast/promise.tsx`     | Async `toast.promise(...)` loading → success / error transition |
| `toast-invert`      | `toast/invert.tsx`      | High-contrast `invert` polarity mode with `closeButton`         |
| `toast-rtl`         | `toast/rtl.tsx`         | Mandatory RTL layout check with `dir="rtl"` mirroring           |

---

## 7. Definition of Done Checklist

Follow [COMPONENT_CHECKLIST.md](../docs/COMPONENT_CHECKLIST.md):

- [ ] Package created at `packages/components/toast/` with `'use client';` in `src/index.ts` and `tsup.config.ts` banner
- [ ] Imperative `toast` API (`success`, `info`, `warning`, `error`, `loading`, `promise`, `custom`, `dismiss`) + `<Toaster />` root component exported
- [ ] Explicit `displayName` set (`IdeasUI.Toaster`, `IdeasUI.ToastItem`)
- [ ] All Sonner-parity props implemented (`description`, `closeButton`, `invert`, `duration`, `position`, `dismissible`, `icon`, `action`, `cancel`, `id`, `testId`, `toasterId`, `onDismiss`, `onAutoClose`, `containerAriaLabel`, `actionButtonStyle`, `cancelButtonStyle`, `expand`, `visibleToasts`, `richColors`)
- [ ] Adaptive swipe-to-dismiss, hover/focus pause-timer, and stacking/expand CSS transitions implemented
- [ ] Added to `packages/core/react/package.json` + `src/index.ts` and linked via `pnpm install --offline`
- [ ] Recipe & `@layer components` CSS created at `packages/core/theme/src/recipes/toast/` and imported in `recipes/index.ts` + `recipes/index.css`
- [ ] Semantic OKLCH tokens only (no raw Tailwind palette colors, no `dark:` prefix) + logical RTL properties
- [ ] Registered in `scripts/props-extractor/props-extractor.config.mjs` and extracted via `pnpm extract:props`
- [ ] Registered in `meta.json`, `components/index.mdx`, `components-registry.ts`, `apps/docs/components/mdx/thumbnails/`, `components-bem.ts`, and `showcase/index.ts`
- [ ] All showcases created in `apps/docs/showcase/toast/` including mandatory `rtl.tsx`
- [ ] MDX page created at `apps/docs/content/react/components/(overlays)/toast.mdx` with `<QuickNav>`, `<Preview>`, `## Accessibility`, `## Standalone CSS`, `### BEM CSS Classes`, and `<APIReferenceViewer componentName="toaster" />`
- [ ] Storybook stories created using `@storybook/react-vite`
- [ ] Builds (`@ideasui/theme`, `@ideasui/toast`, `@ideasui/styles`, `@ideasui/react`), `eslint --max-warnings=0`, typecheck, and `vitest-axe` pass cleanly
