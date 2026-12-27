# Alert Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `Alert` + `AlertIcon` + `AlertContent` + `AlertTitle` + `AlertDescription` + `AlertAction` + `AlertCloseButton` (Compound + Single Component Shorthand)
- **Package:** `@ideasui/alert`
- **Directory:** `packages/components/alert/`
- **Primary Exports:** `Alert`, `AlertIcon`, `AlertContent`, `AlertTitle`, `AlertDescription`, `AlertAction`, `AlertCloseButton` (plus dot-notation `Alert.Icon`, `Alert.Content`, `Alert.Title`, `Alert.Description`, `Alert.Action`, `Alert.CloseButton` and all TypeScript types)
- **Category:** Feedback
- **Recipe Location:** `packages/core/theme/src/recipes/alert/alert.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/alert/alert.css`

### Purpose

`Alert` displays a prominent, contextual inline feedback message to communicate system status, validation summaries, tips, warnings, or errors. It supports both **Single Component (Shorthand)** usage for quick banners and a **Compound API** for rich, custom layouts — composable with `@ideasui/button`, `@ideasui/link`, `@ideasui/chip`, and `@ideasui/spinner`.

> For transient, auto-dismissing notifications triggered asynchronously, use a future `@ideasui/toast` component. `Alert` is intended for inline, persistent or user-dismissable feedback anchored within page flow.

Key Features:

- **Compound + Single Component (Shorthand) APIs** — pass `title`, `description`, `icon`, `action`, and `isDismissable` directly to `<Alert />` **or** compose `<Alert.Icon>`, `<Alert.Content>`, `<Alert.Title>`, `<Alert.Description>`, `<Alert.Action>`, and `<Alert.CloseButton>` manually
- **Semantic status/color presets** — `default`, `info`, `success`, `warning`, `danger`
- **Visual variants** — `soft` (tinted background, default), `solid` (high-emphasis filled), `outline` (transparent with colored border), `bordered` (surface background with subtle border), `subtle` (neutral surface with colored icon/accent), `accent` (leading logical start-edge status bar using `border-s-4`)
- **Size density scale** — `sm`, `md` (default), `lg`
- **Border radius scale** — `none`, `sm`, `md`, `lg` (default), `full`
- **Built-in status icons** — crisp inline SVG icons auto-selected per `status`, overrideable via `icon` or hidden via `hideIcon`
- **Dismissable support** — controlled (`isVisible` + `onClose`) and uncontrolled (`defaultVisible` + `onClose`) modes with accessible close trigger
- **Actions slot** — inline or stacked action controls (`action` prop or `<Alert.Action>`) for retry, undo, or Learn More CTAs
- **Accessible live regions** — defaults `role="alert"` for `warning`/`danger` (assertive interruption) and `role="status"` for `default`/`info`/`success` (polite announcement), overrideable via `role`
- **Real IdeasUI OKLCH tokens** — `bg-surface`, `bg-surface-subtle`, `bg-info-subtle`, `bg-success-subtle`, `bg-warning-subtle`, `bg-danger-subtle`, `text-content-primary`, `text-content-secondary`, `border-border-base`, `outline-border-focus`
- **Logical properties for RTL** — uses `border-s-*`, `ps-*`, `pe-*`, `ms-auto`, `text-start` so accents, icons, and close buttons mirror cleanly under `dir="rtl"`
- **`'use client'` SSR-safe entrypoint**
- **Zero-violation `vitest-axe` accessibility testing**

---

## 2. Package Architecture & Directory Map

```
packages/components/alert/
├── src/
│   ├── alert.tsx                 ← Root Alert + shorthand rendering + dot-notation
│   ├── alert-icon.tsx            ← Status icon container (auto SVG or custom icon)
│   ├── alert-content.tsx         ← Flexible content column wrapper
│   ├── alert-title.tsx           ← Semantic title element
│   ├── alert-description.tsx     ← Supporting message description
│   ├── alert-action.tsx          ← Action buttons / links container
│   ├── alert-close-button.tsx    ← Accessible dismiss button (React Aria / semantic <button>)
│   ├── alert-icons.tsx           ← Internal default SVG icons per status (aria-hidden)
│   ├── alert-context.ts          ← AlertContext + required hook
│   ├── alert.types.ts            ← Full TypeScript interfaces with JSDoc
│   └── index.ts                  ← 'use client' barrel export
├── __tests__/
│   └── alert.test.tsx            ← Vitest + RTL + vitest-axe
├── stories/
│   └── alert.stories.tsx         ← Storybook stories (@storybook/react-vite)
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/alert/
├── alert.ts                      ← Tailwind Variants tv() slot recipe
├── alert.css                     ← @layer components standalone BEM CSS
└── index.ts                      ← Recipe barrel export
```

### Dependency Flow

```
@ideasui/alert → @ideasui/theme, @ideasui/utils
@ideasui/react → @ideasui/alert (re-export in master barrel)
```

> `@ideasui/alert` intentionally avoids importing `@ideasui/button` to stay a lightweight Feedback primitive (using a native styled `<button type="button">` or `react-aria-components` `Button` for `AlertCloseButton`). Consumer apps compose `@ideasui/button` and `@ideasui/link` inside `action` / `<Alert.Action>`.

---

## 3. Component Architecture

### Slot Map

| Sub-Component      | `data-slot`          | Default Element | Notes                                                             |
| ------------------ | -------------------- | --------------- | ----------------------------------------------------------------- |
| `Alert`            | `alert`              | `<div>`         | Root container with `role="status"` or `role="alert"`             |
| `AlertIcon`        | `alert-icon`         | `<span>`        | Leading status icon wrapper (`aria-hidden="true"`)                |
| `AlertContent`     | `alert-content`      | `<div>`         | Flexible column wrapping title, description, and stacked actions  |
| `AlertTitle`       | `alert-title`        | `<div>`         | Primary heading/summary text (`font-medium`)                      |
| `AlertDescription` | `alert-description`  | `<div>`         | Secondary supporting copy                                         |
| `AlertAction`      | `alert-action`       | `<div>`         | Trailing or bottom action bar for buttons/links                   |
| `AlertCloseButton` | `alert-close-button` | `<button>`      | `type="button"`, default `aria-label="Dismiss alert"`, focus ring |

### BEM Class Names

- `.ideasui-alert`
- `.ideasui-alert--default`, `.ideasui-alert--info`, `.ideasui-alert--success`, `.ideasui-alert--warning`, `.ideasui-alert--danger`
- `.ideasui-alert--soft`, `.ideasui-alert--solid`, `.ideasui-alert--outline`, `.ideasui-alert--bordered`, `.ideasui-alert--subtle`, `.ideasui-alert--accent`
- `.ideasui-alert--sm`, `.ideasui-alert--md`, `.ideasui-alert--lg`
- `.ideasui-alert--radius-none`, `.ideasui-alert--radius-sm`, `.ideasui-alert--radius-md`, `.ideasui-alert--radius-lg`, `.ideasui-alert--radius-full`
- `.ideasui-alert__icon`
- `.ideasui-alert__content`
- `.ideasui-alert__title`
- `.ideasui-alert__description`
- `.ideasui-alert__action`
- `.ideasui-alert__close-button`

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { Alert, Button } from '@ideasui/react';

// 1. Single Component (Shorthand)
<Alert
  status="success"
  variant="soft"
  title="Changes saved"
  description="Your workspace settings have been updated."
  isDismissable
  onClose={() => console.log('Alert dismissed')}
/>

// 2. Shorthand with Action
<Alert
  status="warning"
  variant="accent"
  title="Storage almost full"
  description="You have used 92% of your available quota."
  action={
    <Button size="sm" variant="outline" color="warning">
      Upgrade plan
    </Button>
  }
/>

// 3. Compound API (Full Control)
<Alert status="danger" variant="outline">
  <Alert.Icon />
  <Alert.Content>
    <Alert.Title>Deployment failed</Alert.Title>
    <Alert.Description>
      Build exited with code 1. Check the build logs for details.
    </Alert.Description>
  </Alert.Content>
  <Alert.Action>
    <Button size="sm" variant="soft" color="danger">
      Retry
    </Button>
  </Alert.Action>
  <Alert.CloseButton aria-label="Dismiss deployment error" />
</Alert>
```

### TypeScript Definition (`alert.types.ts`)

```tsx
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

/** Semantic status tone for the alert. */
export type AlertStatus = 'default' | 'info' | 'success' | 'warning' | 'danger';

/** Visual surface treatment for the alert. */
export type AlertVariant = 'soft' | 'solid' | 'outline' | 'bordered' | 'subtle' | 'accent';

/** Spacing and typography density preset. */
export type AlertSize = 'sm' | 'md' | 'lg';

/** Corner radius preset matching IdeasUI theme tokens. */
export type AlertRadius = 'none' | 'sm' | 'md' | 'lg' | 'full';

/** ARIA live-region role override. */
export type AlertRole = 'alert' | 'status';

/** Slot class name overrides for Alert sub-elements. */
export interface AlertClassNames {
  readonly base?: string;
  readonly icon?: string;
  readonly content?: string;
  readonly title?: string;
  readonly description?: string;
  readonly action?: string;
  readonly closeButton?: string;
}

/** Optional extra props forwarded to individual Alert slots. */
export interface AlertSlotProps {
  readonly icon?: HTMLAttributes<HTMLSpanElement>;
  readonly content?: HTMLAttributes<HTMLDivElement>;
  readonly title?: HTMLAttributes<HTMLDivElement>;
  readonly description?: HTMLAttributes<HTMLDivElement>;
  readonly action?: HTMLAttributes<HTMLDivElement>;
  readonly closeButton?: ButtonHTMLAttributes<HTMLButtonElement>;
}

/** Props for the root `Alert` component. */
export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Semantic status/color tone. @default 'default' */
  readonly status?: AlertStatus;
  /** Visual framing variant. @default 'soft' */
  readonly variant?: AlertVariant;
  /** Density size preset. @default 'md' */
  readonly size?: AlertSize;
  /** Border radius preset. @default 'lg' */
  readonly radius?: AlertRadius;
  /** Shorthand title content rendered inside `AlertTitle`. */
  readonly title?: ReactNode;
  /** Shorthand description content rendered inside `AlertDescription`. */
  readonly description?: ReactNode;
  /** Custom leading icon replacing the default status icon. */
  readonly icon?: ReactNode;
  /** Hides the leading icon slot when true. @default false */
  readonly hideIcon?: boolean;
  /** Shorthand action node (e.g., button or link) rendered inside `AlertAction`. */
  readonly action?: ReactNode;
  /** Shows a dismiss button and enables closing in shorthand mode. @default false */
  readonly isDismissable?: boolean;
  /** Controlled visibility state. */
  readonly isVisible?: boolean;
  /** Initial uncontrolled visibility state. @default true */
  readonly defaultVisible?: boolean;
  /** Callback fired when the alert is dismissed. */
  readonly onClose?: () => void;
  /** Accessible label for the default dismiss button. @default 'Dismiss alert' */
  readonly closeLabel?: string;
  /** Override ARIA role. Defaults to `'alert'` for warning/danger, `'status'` otherwise. */
  readonly role?: AlertRole;
  /** Slot class name overrides. */
  readonly classNames?: AlertClassNames;
  /** Additional props forwarded to internal slots. */
  readonly slotProps?: AlertSlotProps;
}

/** Props for `AlertIcon`. */
export interface AlertIconProps extends HTMLAttributes<HTMLSpanElement> {
  /** Custom icon override; falls back to the context status icon. */
  readonly children?: ReactNode;
}

/** Props for `AlertContent`. */
export type AlertContentProps = HTMLAttributes<HTMLDivElement>;

/** Props for `AlertTitle`. */
export type AlertTitleProps = HTMLAttributes<HTMLDivElement>;

/** Props for `AlertDescription`. */
export type AlertDescriptionProps = HTMLAttributes<HTMLDivElement>;

/** Props for `AlertAction`. */
export type AlertActionProps = HTMLAttributes<HTMLDivElement>;

/** Props for `AlertCloseButton`. */
export interface AlertCloseButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible label announced by screen readers. @default 'Dismiss alert' */
  readonly 'aria-label'?: string;
}
```

### Default Behavior Rules

- **Auto `role`:** If `role` is omitted, `status === 'danger' || status === 'warning'` renders `role="alert"` (`aria-live="assertive"`), and `default` / `info` / `success` renders `role="status"` (`aria-live="polite"`).
- **Controlled vs. uncontrolled visibility:** When `isVisible` is defined, visibility is strictly controlled by the parent (`onClose` is invoked on dismiss). When `isVisible` is omitted, internal state initializes from `defaultVisible` (`true`) and hides the alert on dismiss.
- **Shorthand vs. compound detection:** When `children` is provided, `Alert` renders `children` inside `AlertContext.Provider` (compound mode). When `children` is omitted, `Alert` renders `AlertIcon`, `AlertContent` (`AlertTitle` + `AlertDescription`), `AlertAction`, and `AlertCloseButton` from shorthand props.
- **Data attributes on root:** Expose `data-slot="alert"`, `data-status={status}`, and `data-variant={variant}` for CSS/test targeting.
- **Zero-padding / RTL hygiene:** Use logical properties (`ps-*`, `pe-*`, `ms-auto`, `border-s-4`, `text-start`) and semantic OKLCH tokens only — never raw Tailwind palette colors or `dark:` modifiers.

---

## 5. Accessibility Requirements (WCAG 2.1 AA)

- Appropriate ARIA live-region semantics: `role="alert"` for urgent `warning`/`danger` states and `role="status"` for informational `default`/`info`/`success` states
- Decorative default status icons render with `aria-hidden="true"` so screen readers do not announce duplicate labels
- `AlertCloseButton` renders a native `<button type="button">` with default `aria-label="Dismiss alert"` (customizable via `closeLabel` or `aria-label`)
- Clear keyboard focus indicator using `data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2 data-[focus-visible]:outline-border-focus` (or matching focus utility)
- Color contrast meets WCAG 2.1 AA (`>= 4.5:1` for text across all `soft`, `solid`, `outline`, `bordered`, `subtle`, and `accent` variants in both light and dark themes via OKLCH tokens)
- Status is never communicated by color alone — every status pairs a distinct icon and descriptive text
- Logical CSS properties ensure full RTL mirroring for leading icons, accent borders, and trailing close buttons
- Respects `@media (prefers-reduced-motion: reduce)` for any entrance/dismiss transitions
- Must pass `vitest-axe` with **zero violations** (all statuses, variants, dismissable, actions, compound, and RTL)

---

## 6. Docs Showcases (`apps/docs/showcase/alert/`)

| Demo Key            | File                    | Description                                                |
| ------------------- | ----------------------- | ---------------------------------------------------------- |
| `alert-default`     | `alert/default.tsx`     | Basic shorthand alert with title and description           |
| `alert-statuses`    | `alert/statuses.tsx`    | `default`, `info`, `success`, `warning`, and `danger`      |
| `alert-variants`    | `alert/variants.tsx`    | `soft`, `solid`, `outline`, `bordered`, `subtle`, `accent` |
| `alert-sizes`       | `alert/sizes.tsx`       | `sm`, `md`, and `lg` density presets                       |
| `alert-radius`      | `alert/radius.tsx`      | `none`, `sm`, `md`, `lg`, and `full` corner radii          |
| `alert-custom-icon` | `alert/custom-icon.tsx` | Custom `icon` override and `hideIcon` mode                 |
| `alert-dismissable` | `alert/dismissable.tsx` | Uncontrolled & controlled dismiss with reset `Button`      |
| `alert-with-action` | `alert/with-action.tsx` | Composed with IdeasUI `Button` and `Link` actions          |
| `alert-compound`    | `alert/compound.tsx`    | Full compound API (`Alert.Icon`, `Alert.Content`, etc.)    |
| `alert-rtl`         | `alert/rtl.tsx`         | Mandatory RTL layout check with `dir="rtl"` mirroring      |

---

## 7. Definition of Done Checklist

Follow [COMPONENT_CHECKLIST.md](../docs/COMPONENT_CHECKLIST.md):

- [ ] Package created at `packages/components/alert/` with `'use client';` in `src/index.ts` and `tsup.config.ts` banner
- [ ] Compound dot-notation + named exports + **Single Component (Shorthand)** (`title`, `description`, `icon`, `hideIcon`, `action`, `isDismissable`, `isVisible`, `defaultVisible`, `onClose`)
- [ ] Explicit `displayName` set (`IdeasUI.Alert`, `IdeasUI.AlertIcon`, `IdeasUI.AlertContent`, `IdeasUI.AlertTitle`, `IdeasUI.AlertDescription`, `IdeasUI.AlertAction`, `IdeasUI.AlertCloseButton`)
- [ ] `React.forwardRef` + `useMemo` recipe/context memoization + `data-slot="*"` on every slot
- [ ] Added to `packages/core/react/package.json` + `src/index.ts` and linked via `pnpm install --offline`
- [ ] Recipe & `@layer components` CSS created at `packages/core/theme/src/recipes/alert/` and imported in `recipes/index.ts` + `recipes/index.css`
- [ ] Semantic OKLCH tokens only (no raw Tailwind palette colors, no `dark:` prefix) + logical RTL properties
- [ ] Registered in `scripts/props-extractor/props-extractor.config.mjs` and extracted via `pnpm extract:props`
- [ ] Registered in `meta.json`, `components/index.mdx`, `components-registry.ts`, `thumbnail-previews.tsx` (category module under `apps/docs/components/mdx/thumbnails/`), `components-bem.ts`, and `showcase/index.ts`
- [ ] All showcases created in `apps/docs/showcase/alert/` including mandatory `rtl.tsx` (dogfooding IdeasUI components from `@ideasui/react`)
- [ ] MDX page created at `apps/docs/content/react/components/(feedback)/alert.mdx` with `<QuickNav>`, `<Preview>`, `## Accessibility`, `## Standalone CSS`, `### BEM CSS Classes`, and `<APIReferenceViewer componentName="alert" />`
- [ ] Storybook stories created using `@storybook/react-vite`
- [ ] Builds (`@ideasui/theme`, `@ideasui/alert`, `@ideasui/styles`, `@ideasui/react`), `eslint --max-warnings=0`, typecheck, and `vitest-axe` pass cleanly
