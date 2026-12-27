# Stepper Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `Stepper` + `StepperItem` + `StepperTrigger` + `StepperIndicator` + `StepperTitle` + `StepperDescription` + `StepperSeparator` + `StepperContent` (Compound + Single Component Shorthand)
- **Package:** `@ideasui/stepper`
- **Directory:** `packages/components/stepper/`
- **Primary Exports:** `Stepper`, `StepperItem`, `StepperTrigger`, `StepperIndicator`, `StepperTitle`, `StepperDescription`, `StepperSeparator`, `StepperContent` (plus dot-notation `Stepper.Item`, `Stepper.Trigger`, `Stepper.Indicator`, `Stepper.Title`, `Stepper.Description`, `Stepper.Separator`, `Stepper.Content` and all TypeScript types)
- **Category:** Navigation
- **Recipe Location:** `packages/core/theme/src/recipes/stepper/stepper.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/stepper/stepper.css`

### Purpose

`Stepper` guides users through a multi-step sequence such as onboarding flows, checkout processes, account setup wizards, or multi-page forms. It clearly communicates which step is active, which steps are completed or have errors, and supports both linear and non-linear navigation.

> For continuous percentage completion of a single background task, use `@ideasui/progress-bar`. Use `@ideasui/stepper` for discrete user-driven stages.

Key Features:

- **Compound + Single Component (Shorthand) APIs** — pass `steps` array + `activeStep` directly to `<Stepper />` **or** compose `<Stepper.Item>`, `<Stepper.Trigger>`, `<Stepper.Indicator>`, `<Stepper.Title>`, `<Stepper.Description>`, `<Stepper.Separator>`, and `<Stepper.Content>` manually
- **Orientations** — `horizontal` (default) and `vertical` (ideal for mobile or dense forms with inline step content)
- **Visual variants** — `default` (numbered circle indicators), `outline` (bordered indicators), `solid` (filled step badges), `bar` (segmented top progress bar), `dots` (compact minimalist dots)
- **Size density scale** — `sm`, `md` (default), `lg`
- **Semantic color presets** — `primary` (default), `secondary`, `success`, `warning`, `danger`, `info`
- **Automatic step states** — derives `completed`, `active`, `upcoming` from `activeStep`, with per-step overrides for `error`, `loading`, and `optional`
- **Controlled & uncontrolled state** — supports `activeStep` / `onStepChange` and `defaultActiveStep`
- **Linear & clickable modes** — `isLinear` prevents skipping ahead to uncompleted steps; `isClickable` toggles interactive navigation
- **Keyboard navigation** — arrow keys (`ArrowLeft`/`ArrowRight` in horizontal with RTL flipping, `ArrowUp`/`ArrowDown` in vertical), `Home`, `End`, `Enter`, `Space`
- **Real IdeasUI OKLCH tokens** — `bg-primary`, `text-on-primary`, `bg-success`, `bg-danger`, `bg-surface`, `bg-surface-muted`, `border-border-base`, `text-content-primary`, `text-content-secondary`, `outline-border-focus`
- **Logical RTL properties** — `ps-*`, `pe-*`, `ms-*`, `text-start`, mirrored arrow-key navigation under `dir="rtl"`
- **`'use client'` SSR-safe entrypoint**
- **Zero-violation `vitest-axe` accessibility testing**

---

## 2. Package Architecture & Directory Map

```
packages/components/stepper/
├── src/
│   ├── stepper.tsx                 ← Root Stepper + shorthand rendering + dot-notation
│   ├── stepper-item.tsx            ← Semantic <li> step wrapper + state derivation
│   ├── stepper-trigger.tsx         ← Interactive <button> (or static container when non-clickable)
│   ├── stepper-indicator.tsx       ← Number, check icon, error icon, spinner, or custom icon
│   ├── stepper-title.tsx           ← Step heading/label
│   ├── stepper-description.tsx     ← Optional supporting subtitle / "Optional" tag
│   ├── stepper-separator.tsx       ← Connecting line between steps (role="presentation")
│   ├── stepper-content.tsx         ← Optional step panel content (for vertical / wizard views)
│   ├── stepper-icons.tsx           ← Internal default check & error SVG icons (aria-hidden)
│   ├── stepper-context.ts          ← StepperContext + StepperItemContext + required hooks
│   ├── stepper.types.ts            ← Full TypeScript interfaces with JSDoc
│   └── index.ts                    ← 'use client' barrel export
├── __tests__/
│   └── stepper.test.tsx            ← Vitest + RTL + vitest-axe
├── stories/
│   └── stepper.stories.tsx         ← Storybook stories (@storybook/react-vite)
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/stepper/
├── stepper.ts                      ← Tailwind Variants tv() slot recipe
├── stepper.css                     ← @layer components standalone BEM CSS
└── index.ts                        ← Recipe barrel export
```

### Dependency Flow

```
@ideasui/stepper → @ideasui/theme, @ideasui/utils
@ideasui/react   → @ideasui/stepper (re-export in master barrel)
```

---

## 3. Component Architecture

### Slot Map

| Sub-Component        | `data-slot`           | Default Element    | Notes                                                              |
| -------------------- | --------------------- | ------------------ | ------------------------------------------------------------------ |
| `Stepper`            | `stepper`             | `<nav>`/`<div>`    | Root container (`data-orientation`, `data-variant`)                |
| List                 | `stepper-list`        | `<ol>`             | Ordered list preserving step count and sequence                    |
| `StepperItem`        | `stepper-item`        | `<li>`             | Exposes `data-status` (`completed`, `active`, `upcoming`, `error`) |
| `StepperTrigger`     | `stepper-trigger`     | `<button>`/`<div>` | Interactive button when clickable; `aria-current="step"` on active |
| `StepperIndicator`   | `stepper-indicator`   | `<span>`           | Number, checkmark, error icon, or custom icon                      |
| `StepperTitle`       | `stepper-title`       | `<span>`           | Step label text                                                    |
| `StepperDescription` | `stepper-description` | `<span>`           | Optional step hint / description                                   |
| `StepperSeparator`   | `stepper-separator`   | `<div>`            | Connector line (`aria-hidden="true"`, `data-completed`)            |
| `StepperContent`     | `stepper-content`     | `<div>`            | Optional body panel rendered for the active step                   |

### BEM Class Names

- `.ideasui-stepper`
- `.ideasui-stepper--horizontal`, `.ideasui-stepper--vertical`
- `.ideasui-stepper--default`, `.ideasui-stepper--outline`, `.ideasui-stepper--solid`, `.ideasui-stepper--bar`, `.ideasui-stepper--dots`
- `.ideasui-stepper--sm`, `.ideasui-stepper--md`, `.ideasui-stepper--lg`
- `.ideasui-stepper--primary`, `.ideasui-stepper--secondary`, `.ideasui-stepper--success`, `.ideasui-stepper--warning`, `.ideasui-stepper--danger`, `.ideasui-stepper--info`
- `.ideasui-stepper__list`
- `.ideasui-stepper__item` (`[data-status='completed' | 'active' | 'upcoming' | 'error']`)
- `.ideasui-stepper__trigger`
- `.ideasui-stepper__indicator`
- `.ideasui-stepper__title`
- `.ideasui-stepper__description`
- `.ideasui-stepper__separator`
- `.ideasui-stepper__content`

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { Button, Stepper } from '@ideasui/react';
import { CreditCard, PackageCheck, User } from 'lucide-react';
import { useState } from 'react';

// 1. Single Component (Shorthand)
const [step, setStep] = useState(1);

<Stepper
  activeStep={step}
  onStepChange={setStep}
  steps={[
    { id: 'account', title: 'Account', description: 'Create credentials', icon: <User /> },
    { id: 'payment', title: 'Payment', description: 'Billing details', icon: <CreditCard /> },
    { id: 'review', title: 'Review', description: 'Confirm order', icon: <PackageCheck /> },
  ]}
/>

// 2. Vertical with Linear Mode & Content Panels
<Stepper
  orientation="vertical"
  activeStep={step}
  onStepChange={setStep}
  isLinear
  color="success"
>
  <Stepper.Item step={0}>
    <Stepper.Trigger>
      <Stepper.Indicator />
      <div>
        <Stepper.Title>Profile details</Stepper.Title>
        <Stepper.Description>Basic workspace info</Stepper.Description>
      </div>
    </Stepper.Trigger>
    <Stepper.Content>
      <p>Enter your name and company details.</p>
      <Button size="sm" onPress={() => setStep(1)}>Continue</Button>
    </Stepper.Content>
    <Stepper.Separator />
  </Stepper.Item>

  <Stepper.Item step={1}>
    <Stepper.Trigger>
      <Stepper.Indicator />
      <div>
        <Stepper.Title>Invite team</Stepper.Title>
        <Stepper.Description>Optional</Stepper.Description>
      </div>
    </Stepper.Trigger>
    <Stepper.Content>
      <p>Add collaborators to your workspace.</p>
    </Stepper.Content>
  </Stepper.Item>
</Stepper>
```

### TypeScript Definition (`stepper.types.ts`)

```tsx
import type { ButtonHTMLAttributes, HTMLAttributes, LiHTMLAttributes, ReactNode } from 'react';

/** Layout axis for step items and connectors. */
export type StepperOrientation = 'horizontal' | 'vertical';

/** Visual style treatment for step indicators and connectors. */
export type StepperVariant = 'default' | 'outline' | 'solid' | 'bar' | 'dots';

/** Indicator and typography size preset. */
export type StepperSize = 'sm' | 'md' | 'lg';

/** Semantic accent color for active and completed steps. */
export type StepperColor = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';

/** Computed or overridden state of an individual step. */
export type StepStatus = 'completed' | 'active' | 'upcoming' | 'error' | 'loading';

/** Slot class name overrides for Stepper sub-elements. */
export interface StepperClassNames {
  readonly base?: string;
  readonly list?: string;
  readonly item?: string;
  readonly trigger?: string;
  readonly indicator?: string;
  readonly title?: string;
  readonly description?: string;
  readonly separator?: string;
  readonly content?: string;
}

/** Declarative step configuration used by shorthand `steps` prop. */
export interface StepperStepConfig {
  /** Unique identifier for the step. */
  readonly id?: string | number;
  /** Visible step heading. */
  readonly title: ReactNode;
  /** Optional subtitle below the title. */
  readonly description?: ReactNode;
  /** Optional custom icon replacing the step number. */
  readonly icon?: ReactNode;
  /** Optional step panel content. */
  readonly content?: ReactNode;
  /** Optional status override (`error`, `loading`, `completed`). */
  readonly status?: StepStatus;
  /** Marks the step as optional (renders helper label if no description). */
  readonly isOptional?: boolean;
  /** Disables interaction on this step. @default false */
  readonly isDisabled?: boolean;
}

/** Props for the root `Stepper` component. */
export interface StepperProps extends HTMLAttributes<HTMLElement> {
  /** Controlled 0-based active step index. */
  readonly activeStep?: number;
  /** Initial uncontrolled 0-based active step index. @default 0 */
  readonly defaultActiveStep?: number;
  /** Fired when user selects a navigable step. */
  readonly onStepChange?: (stepIndex: number) => void;
  /** Layout orientation. @default 'horizontal' */
  readonly orientation?: StepperOrientation;
  /** Visual variant preset. @default 'default' */
  readonly variant?: StepperVariant;
  /** Density size preset. @default 'md' */
  readonly size?: StepperSize;
  /** Semantic color for active/completed states. @default 'primary' */
  readonly color?: StepperColor;
  /** Allows clicking steps to jump directly. @default true */
  readonly isClickable?: boolean;
  /** Restricts forward jumps to uncompleted steps. @default false */
  readonly isLinear?: boolean;
  /** Disables all step interactions. @default false */
  readonly isDisabled?: boolean;
  /** Shorthand array of step configs. */
  readonly steps?: readonly StepperStepConfig[];
  /** Accessible label for the stepper navigation landmark. @default 'Progress steps' */
  readonly 'aria-label'?: string;
  /** Slot class name overrides. */
  readonly classNames?: StepperClassNames;
  /** Compound children overriding shorthand `steps`. */
  readonly children?: ReactNode;
}

/** Props for `StepperItem`. */
export interface StepperItemProps extends LiHTMLAttributes<HTMLLIElement> {
  /** 0-based step index (required in compound mode). */
  readonly step: number;
  /** Optional status override (`error`, `loading`, `completed`). */
  readonly status?: StepStatus;
  /** Disables clicking this specific step. @default false */
  readonly isDisabled?: boolean;
}

/** Props for `StepperTrigger`. */
export type StepperTriggerProps = ButtonHTMLAttributes<HTMLButtonElement>;

/** Props for `StepperIndicator`. */
export interface StepperIndicatorProps extends HTMLAttributes<HTMLSpanElement> {
  /** Custom icon or number overriding default indicator. */
  readonly children?: ReactNode;
}

/** Props for `StepperTitle`. */
export type StepperTitleProps = HTMLAttributes<HTMLSpanElement>;

/** Props for `StepperDescription`. */
export type StepperDescriptionProps = HTMLAttributes<HTMLSpanElement>;

/** Props for `StepperSeparator`. */
export type StepperSeparatorProps = HTMLAttributes<HTMLDivElement>;

/** Props for `StepperContent`. */
export interface StepperContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Keeps inactive step content mounted when true. @default false */
  readonly keepMounted?: boolean;
}
```

### Default Behavior Rules

- **Status derivation:** When `status` is not explicitly overridden on a step, `step < activeStep` → `'completed'`, `step === activeStep` → `'active'`, and `step > activeStep` → `'upcoming'`.
- **Linear guard:** When `isLinear={true}`, steps with `step > activeStep` are marked `disabled` / `aria-disabled="true"` so users must progress sequentially.
- **Indicator defaults:** Shows `step + 1` for `active`/`upcoming`, checkmark SVG for `completed`, warning/error icon for `error`, spinner ring for `loading`, or custom `icon` if passed.
- **Keyboard navigation:** Handles `ArrowRight`/`ArrowLeft` (swapped in RTL) for horizontal steppers and `ArrowDown`/`ArrowUp` for vertical steppers, plus `Home`/`End`, skipping disabled steps.
- **Responsive connector:** Separators use `flex-1` and logical margins so labels and connectors stay aligned cleanly on narrow screens and in RTL layouts.

---

## 5. Accessibility Requirements (WCAG 2.1 AA)

- Renders semantic `<nav aria-label="Progress steps">` wrapping an ordered list `<ol>` / `<li>` so screen readers announce total step count and current position (e.g., _"Step 2 of 4"_)
- Active step trigger sets `aria-current="step"`
- Disabled or linear-locked steps set `disabled` / `aria-disabled="true"`
- Decorative separators and status icons render with `aria-hidden="true"`
- Clear keyboard focus ring (`data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2 data-[focus-visible]:outline-border-focus`)
- State is communicated via shape/icon + text + `aria-current`, never color alone
- Logical CSS properties and RTL-aware arrow keys support `dir="rtl"` seamlessly
- Must pass `vitest-axe` with **zero violations** (horizontal, vertical, clickable, linear, error state, bar/dots variants, and compound API)

---

## 6. Docs Showcases (`apps/docs/showcase/stepper/`)

| Demo Key               | File                       | Description                                                |
| ---------------------- | -------------------------- | ---------------------------------------------------------- |
| `stepper-default`      | `stepper/default.tsx`      | Basic horizontal shorthand stepper with Back/Next buttons  |
| `stepper-orientations` | `stepper/orientations.tsx` | Horizontal vs vertical layout                              |
| `stepper-variants`     | `stepper/variants.tsx`     | `default`, `outline`, `solid`, `bar`, and `dots`           |
| `stepper-sizes`        | `stepper/sizes.tsx`        | `sm`, `md`, and `lg` presets                               |
| `stepper-colors`       | `stepper/colors.tsx`       | Semantic color presets (`primary`, `success`, `danger`)    |
| `stepper-icons`        | `stepper/icons.tsx`        | Custom Lucide icons per step                               |
| `stepper-states`       | `stepper/states.tsx`       | `error`, `loading`, `isOptional`, and `isDisabled` steps   |
| `stepper-linear`       | `stepper/linear.tsx`       | `isLinear` wizard flow enforcing step order                |
| `stepper-compound`     | `stepper/compound.tsx`     | Vertical compound API with inline `Stepper.Content` panels |
| `stepper-rtl`          | `stepper/rtl.tsx`          | Mandatory RTL layout check with `dir="rtl"` mirroring      |

---

## 7. Definition of Done Checklist

Follow [COMPONENT_CHECKLIST.md](../docs/COMPONENT_CHECKLIST.md):

- [ ] Package created at `packages/components/stepper/` with `'use client';` in `src/index.ts` and `tsup.config.ts` banner
- [ ] Compound dot-notation + named exports + **Single Component (Shorthand)** (`steps`, `activeStep`, `defaultActiveStep`, `onStepChange`)
- [ ] Explicit `displayName` set (`IdeasUI.Stepper`, `IdeasUI.StepperItem`, `IdeasUI.StepperTrigger`, `IdeasUI.StepperIndicator`, `IdeasUI.StepperTitle`, `IdeasUI.StepperDescription`, `IdeasUI.StepperSeparator`, `IdeasUI.StepperContent`)
- [ ] `React.forwardRef` + `useMemo` recipe/context memoization + `data-slot="*"` on every slot
- [ ] Added to `packages/core/react/package.json` + `src/index.ts` and linked via `pnpm install --offline`
- [ ] Recipe & `@layer components` CSS created at `packages/core/theme/src/recipes/stepper/` and imported in `recipes/index.ts` + `recipes/index.css`
- [ ] Semantic OKLCH tokens only (no raw Tailwind palette colors, no `dark:` prefix) + logical RTL properties
- [ ] Registered in `scripts/props-extractor/props-extractor.config.mjs` and extracted via `pnpm extract:props`
- [ ] Registered in `meta.json`, `components/index.mdx`, `components-registry.ts`, `apps/docs/components/mdx/thumbnails/`, `components-bem.ts`, and `showcase/index.ts`
- [ ] All showcases created in `apps/docs/showcase/stepper/` including mandatory `rtl.tsx`
- [ ] MDX page created at `apps/docs/content/react/components/(navigation)/stepper.mdx` with `<QuickNav>`, `<Preview>`, `## Accessibility`, `## Standalone CSS`, `### BEM CSS Classes`, and `<APIReferenceViewer componentName="stepper" />`
- [ ] Storybook stories created using `@storybook/react-vite`
- [ ] Builds (`@ideasui/theme`, `@ideasui/stepper`, `@ideasui/styles`, `@ideasui/react`), `eslint --max-warnings=0`, typecheck, and `vitest-axe` pass cleanly
