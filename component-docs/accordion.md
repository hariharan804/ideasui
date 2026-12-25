# Accordion Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `Accordion` + `AccordionItem` + `AccordionTrigger` + `AccordionContent` (Compound)
- **Package:** `@ideasui/accordion`
- **Directory:** `packages/components/accordion/`
- **Primary Exports:** `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent` (plus dot-notation `Accordion.Item`, `Accordion.Trigger`, `Accordion.Content`)
- **Category:** Navigation / Disclosure
- **Recipe Location:** `packages/core/theme/src/recipes/accordion/accordion.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/accordion/accordion.css`

### Purpose

`Accordion` is a vertically stacked set of interactive disclosure headings that each reveal or hide an associated section of content. It supports single or multiple expanded items, controlled and uncontrolled state, keyboard navigation (ArrowUp/ArrowDown/Home/End), smooth height animation respecting `prefers-reduced-motion`, and full WCAG 2.1 AA accessibility via React Aria primitives.

Key Features:

- **Compound + Shorthand exports** — `<Accordion.Item>` or `<AccordionItem>`, `<Accordion.Trigger>` or `<AccordionTrigger>`, `<Accordion.Content>` or `<AccordionContent>`
- **Selection modes** — `selectionMode="single"` (default) or `selectionMode="multiple"`
- **Controlled & uncontrolled** — `expandedKeys` + `onExpandedChange` or `defaultExpandedKeys`
- **Visual variants** — `default` (flat list), `bordered`, `splitted` (card per item), `shadow`
- **Size scale** — `sm`, `md`, `lg`
- **Indicator customization** — default rotating chevron, custom `indicator` prop, or `hideIndicator`
- **Start content** — optional icon/badge slot in the trigger
- **Disabled state** — disable the whole accordion (`isDisabled`) or individual items
- **Real IdeasUI OKLCH tokens** — `bg-surface`, `bg-surface-muted`, `border-border-base`, `focus-visible:outline-border-focus`
- **`'use client'` SSR-safe entrypoint**
- **`data-slot` attributes** on every rendered DOM slot
- **Zero-violation `vitest-axe` accessibility testing**

---

## 2. Package Architecture & Directory Map

```
packages/components/accordion/
├── src/
│   ├── accordion.tsx          ← Root Accordion + compound dot-notation attachments
│   ├── accordion-item.tsx     ← AccordionItem slot
│   ├── accordion-trigger.tsx  ← AccordionTrigger slot (heading + button + indicator)
│   ├── accordion-content.tsx  ← AccordionContent animated panel
│   ├── accordion-context.ts   ← AccordionContext + hooks
│   ├── accordion.types.ts     ← Full TypeScript interfaces with JSDoc
│   └── index.ts               ← 'use client' barrel export
├── __tests__/
│   └── accordion.test.tsx     ← Vitest + RTL + vitest-axe
├── stories/
│   └── accordion.stories.tsx  ← Storybook stories
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/accordion/
├── accordion.ts               ← Tailwind Variants tv() slot recipe
├── accordion.css              ← @layer components standalone BEM CSS
└── index.ts                   ← Recipe barrel export
```

### Dependency Flow

```
@ideasui/accordion → @ideasui/theme, @ideasui/utils, react-aria-components
@ideasui/react     → @ideasui/accordion (re-export in master barrel)
```

---

## 3. Component Architecture

Built on **React Aria** `DisclosureGroup` / `Disclosure` / `Button` / `DisclosurePanel` primitives for complete WAI-ARIA Accordion pattern support.

### Slot Map

| Sub-Component        | `data-slot`           | Default Element          | Notes                                        |
| -------------------- | --------------------- | ------------------------ | -------------------------------------------- |
| `Accordion`          | `accordion`           | `<div>`                  | Root container (`DisclosureGroup`)           |
| `AccordionItem`      | `accordion-item`      | `<div>`                  | Individual item wrapper (`Disclosure`)       |
| `AccordionTrigger`   | `accordion-trigger`   | `<button>` inside `<h3>` | Interactive header with chevron indicator    |
| `AccordionIndicator` | `accordion-indicator` | `<span>`                 | Rotating chevron icon (`aria-hidden="true"`) |
| `AccordionContent`   | `accordion-content`   | `<div>`                  | Collapsible content panel (`role="region"`)  |

### Anatomy

```
Accordion (data-slot="accordion")
└── AccordionItem (data-slot="accordion-item", data-expanded)
    ├── <h3>
    │   └── AccordionTrigger (data-slot="accordion-trigger")
    │       ├── startContent (optional)
    │       ├── {title / children}
    │       └── indicator (data-slot="accordion-indicator", aria-hidden="true")
    └── AccordionContent (data-slot="accordion-content")
        └── {panel content}
```

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@ideasui/react';

// Compound dot notation (recommended)
<Accordion defaultExpandedKeys={['faq-1']} variant="bordered">
  <Accordion.Item id="faq-1">
    <Accordion.Trigger>What is IdeasUI?</Accordion.Trigger>
    <Accordion.Content>
      A modern React component library built with Tailwind CSS v4, React Aria, and OKLCH tokens.
    </Accordion.Content>
  </Accordion.Item>
  <Accordion.Item id="faq-2">
    <Accordion.Trigger>Is it accessible?</Accordion.Trigger>
    <Accordion.Content>
      Yes — every component targets WCAG 2.1 AA and passes vitest-axe with zero violations.
    </Accordion.Content>
  </Accordion.Item>
</Accordion>

// Multiple expanded items
<Accordion selectionMode="multiple" variant="splitted">
  <AccordionItem id="a">
    <AccordionTrigger>Section A</AccordionTrigger>
    <AccordionContent>Content A</AccordionContent>
  </AccordionItem>
  <AccordionItem id="b">
    <AccordionTrigger>Section B</AccordionTrigger>
    <AccordionContent>Content B</AccordionContent>
  </AccordionItem>
</Accordion>

// Controlled
const [expandedKeys, setExpandedKeys] = useState(new Set(['faq-1']));
<Accordion expandedKeys={expandedKeys} onExpandedChange={setExpandedKeys}>
  ...
</Accordion>
```

### TypeScript Definition (`accordion.types.ts`)

```tsx
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { Key } from 'react-aria-components';

export type AccordionVariant = 'default' | 'bordered' | 'splitted' | 'shadow';
export type AccordionSize = 'sm' | 'md' | 'lg';
export type AccordionSelectionMode = 'single' | 'multiple';

export interface AccordionClassNames {
  readonly base?: string;
  readonly item?: string;
  readonly trigger?: string;
  readonly indicator?: string;
  readonly content?: string;
}

export interface AccordionProps extends HTMLAttributes<HTMLDivElement> {
  /** Visual variant. @default 'default' */
  readonly variant?: AccordionVariant;
  /** Size scale controlling trigger padding and typography. @default 'md' */
  readonly size?: AccordionSize;
  /** Whether one or multiple items may be expanded simultaneously. @default 'single' */
  readonly selectionMode?: AccordionSelectionMode;
  /** Controlled set of expanded item IDs. */
  readonly expandedKeys?: Iterable<Key>;
  /** Initial expanded item IDs (uncontrolled). */
  readonly defaultExpandedKeys?: Iterable<Key>;
  /** Fired when expanded item IDs change. */
  readonly onExpandedChange?: (keys: Set<Key>) => void;
  /** Disables all items inside the accordion. @default false */
  readonly isDisabled?: boolean;
  /** Removes the default divider between items. @default false */
  readonly hideDividers?: boolean;
  /** Slot class name overrides. */
  readonly classNames?: AccordionClassNames;
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly children?: ReactNode;
}

export interface AccordionItemProps extends HTMLAttributes<HTMLDivElement> {
  /** Unique identifier for this item. */
  readonly id: string;
  /** Disables this specific item. @default false */
  readonly isDisabled?: boolean;
  /** Custom class names merged onto the item container. */
  readonly className?: string;
  readonly children?: ReactNode;
}

export interface AccordionTriggerProps extends HTMLAttributes<HTMLButtonElement> {
  /** Heading level wrapping the trigger button. @default 'h3' */
  readonly as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  /** Optional leading icon or element. */
  readonly startContent?: ReactNode;
  /** Custom expand/collapse indicator icon. */
  readonly indicator?: ReactNode;
  /** Hides the indicator icon when `true`. @default false */
  readonly hideIndicator?: boolean;
  readonly className?: string;
  readonly children?: ReactNode;
}

export interface AccordionContentProps extends HTMLAttributes<HTMLDivElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}
```

### API Reference Table (`apps/docs/lib/docs/components-props.ts`)

| Component          | Prop                  | Type                                                | Default      | Description                       |
| ------------------ | --------------------- | --------------------------------------------------- | ------------ | --------------------------------- |
| `Accordion`        | `variant`             | `'default' \| 'bordered' \| 'splitted' \| 'shadow'` | `'default'`  | Visual style variant              |
| `Accordion`        | `size`                | `'sm' \| 'md' \| 'lg'`                              | `'md'`       | Padding and typography scale      |
| `Accordion`        | `selectionMode`       | `'single' \| 'multiple'`                            | `'single'`   | Single vs multi-expand            |
| `Accordion`        | `expandedKeys`        | `Iterable<Key>`                                     | `undefined`  | Controlled expanded IDs           |
| `Accordion`        | `defaultExpandedKeys` | `Iterable<Key>`                                     | `undefined`  | Uncontrolled initial expanded IDs |
| `Accordion`        | `onExpandedChange`    | `(keys: Set<Key>) => void`                          | `undefined`  | Change callback                   |
| `Accordion`        | `isDisabled`          | `boolean`                                           | `false`      | Disables all items                |
| `Accordion`        | `hideDividers`        | `boolean`                                           | `false`      | Hides item separators             |
| `AccordionItem`    | `id`                  | `string`                                            | **required** | Unique item key                   |
| `AccordionItem`    | `isDisabled`          | `boolean`                                           | `false`      | Disables this item                |
| `AccordionTrigger` | `as`                  | `'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'`              | `'h3'`       | Wrapper heading level             |
| `AccordionTrigger` | `startContent`        | `ReactNode`                                         | `undefined`  | Leading icon/element              |
| `AccordionTrigger` | `indicator`           | `ReactNode`                                         | chevron      | Custom indicator node             |
| `AccordionTrigger` | `hideIndicator`       | `boolean`                                           | `false`      | Hides chevron indicator           |

---

## 5. Design Tokens & Recipe (`packages/core/theme/src/recipes/accordion/accordion.ts`)

```tsx
import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

export const accordion = tv({
  slots: {
    base: 'ideasui-accordion flex w-full flex-col',
    item: 'ideasui-accordion__item group/item flex flex-col',
    trigger: [
      'ideasui-accordion__trigger flex w-full cursor-pointer items-center justify-between gap-3 text-left font-medium',
      'text-content-primary transition-colors duration-150',
      'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-[-2px]',
      'disabled:pointer-events-none disabled:opacity-50',
    ],
    indicator: [
      'ideasui-accordion__indicator text-content-secondary inline-flex shrink-0 items-center',
      'transition-transform duration-200 group-data-[expanded]/item:rotate-180',
    ],
    content: 'ideasui-accordion__content text-content-secondary text-sm leading-relaxed',
  },

  variants: {
    variant: {
      default: {
        base: 'ideasui-accordion--default divide-border-base divide-y',
      },
      bordered: {
        base: 'ideasui-accordion--bordered border-border-base divide-border-base divide-y overflow-hidden rounded-xl border',
      },
      splitted: {
        base: 'ideasui-accordion--splitted gap-3',
        item: 'border-border-base bg-surface overflow-hidden rounded-xl border',
      },
      shadow: {
        base: 'ideasui-accordion--shadow gap-3',
        item: 'border-border-base bg-surface overflow-hidden rounded-xl border shadow-sm',
      },
    },

    size: {
      sm: {
        trigger: 'px-4 py-3 text-sm',
        content: 'px-4 pb-3 text-xs',
      },
      md: {
        trigger: 'px-5 py-4 text-sm',
        content: 'px-5 pb-4 text-sm',
      },
      lg: {
        trigger: 'px-6 py-5 text-base',
        content: 'px-6 pb-5 text-sm',
      },
    },

    hideDividers: {
      true: {
        base: 'divide-y-0',
      },
    },
  },

  defaultVariants: {
    variant: 'default',
    size: 'md',
    hideDividers: false,
  },
});

export type AccordionVariants = VariantProps<typeof accordion>;
export type AccordionSlots = keyof ReturnType<typeof accordion>;
export type AccordionReturnType = ReturnType<typeof accordion>;
```

---

## 6. Standalone BEM CSS (`packages/core/theme/src/recipes/accordion/accordion.css`)

```css
@layer components {
  .ideasui-accordion {
    @apply flex w-full flex-col;
  }

  .ideasui-accordion--default {
    @apply divide-border-base divide-y;
  }

  .ideasui-accordion--bordered {
    @apply border-border-base divide-border-base divide-y overflow-hidden rounded-xl border;
  }

  .ideasui-accordion--splitted {
    @apply gap-3;
  }

  .ideasui-accordion--shadow {
    @apply gap-3;
  }

  .ideasui-accordion__trigger {
    @apply text-content-primary focus-visible:outline-border-focus flex w-full cursor-pointer items-center justify-between gap-3 text-left font-medium transition-colors duration-150 focus-visible:outline-2;
  }

  .ideasui-accordion__indicator {
    @apply text-content-secondary inline-flex shrink-0 items-center transition-transform duration-200;
  }

  .ideasui-accordion__item[data-expanded] .ideasui-accordion__indicator {
    transform: rotate(180deg);
  }

  .ideasui-accordion__content {
    @apply text-content-secondary text-sm leading-relaxed;
  }

  @media (prefers-reduced-motion: reduce) {
    .ideasui-accordion__trigger,
    .ideasui-accordion__indicator {
      transition: none;
    }
  }
}
```

---

## 7. Behavior Rules

| Behavior                   | Rule                                                                                                            |
| -------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Default `selectionMode`    | `'single'` — expanding one item collapses others                                                                |
| `selectionMode="multiple"` | Any combination of items may remain open simultaneously                                                         |
| Keyboard navigation        | `Enter` / `Space` toggles focused trigger; `ArrowDown` / `ArrowUp` / `Home` / `End` move focus between triggers |
| Disabled items             | Skipped by keyboard navigation; `aria-disabled="true"` set                                                      |
| Indicator icon             | Always `aria-hidden="true"`, rotates `180deg` when item has `data-expanded`                                     |
| `displayName`              | `IdeasUI.Accordion`, `IdeasUI.AccordionItem`, `IdeasUI.AccordionTrigger`, `IdeasUI.AccordionContent`            |
| `data-slot`                | `accordion`, `accordion-item`, `accordion-trigger`, `accordion-indicator`, `accordion-content`                  |

---

## 8. Accessibility Requirements (WCAG 2.1 AA)

- Uses **React Aria** `DisclosureGroup` / `Disclosure` / `Button` / `DisclosurePanel`
- Trigger button is wrapped inside a semantic heading (`<h3>` by default, configurable via `as`)
- `aria-expanded` and `aria-controls` managed automatically
- Content panel carries `role="region"` and `aria-labelledby` pointing to its trigger
- `prefers-reduced-motion` suppresses chevron rotation and color transitions
- Must pass `vitest-axe` with zero violations (default, bordered, multiple, disabled, controlled)

---

## 9. Docs Showcases (`apps/docs/showcase/accordion/`)

| Demo Key               | File                       | Description                                                      |
| ---------------------- | -------------------------- | ---------------------------------------------------------------- |
| `accordion-default`    | `accordion/default.tsx`    | Basic FAQ accordion with `defaultExpandedKeys`                   |
| `accordion-variants`   | `accordion/variants.tsx`   | `default`, `bordered`, `splitted`, `shadow`                      |
| `accordion-multiple`   | `accordion/multiple.tsx`   | `selectionMode="multiple"`                                       |
| `accordion-sizes`      | `accordion/sizes.tsx`      | `sm`, `md`, `lg`                                                 |
| `accordion-icons`      | `accordion/icons.tsx`      | `startContent` + custom `indicator`                              |
| `accordion-controlled` | `accordion/controlled.tsx` | Controlled `expandedKeys` with Expand All / Collapse All buttons |
| `accordion-disabled`   | `accordion/disabled.tsx`   | Disabled item and disabled group                                 |

---

## 10. Definition of Done Checklist

- [ ] Package created at `packages/components/accordion/` with `'use client';` in `src/index.ts`
- [ ] Recipe & `@layer components` CSS created at `packages/core/theme/src/recipes/accordion/`
- [ ] Compound dot-notation (`Accordion.Item`, `Accordion.Trigger`, `Accordion.Content`) + named exports
- [ ] Re-exported from `@ideasui/react`
- [ ] Keyboard navigation (`Enter`, `Space`, `ArrowUp`, `ArrowDown`, `Home`, `End`) verified
- [ ] `vitest-axe` passes with 0 violations
- [ ] Storybook stories created in `packages/components/accordion/stories/accordion.stories.tsx`
- [ ] Registered in `components-registry.ts`, `components-props.ts`, `components-bem.ts`, `thumbnail-previews.tsx`, `meta.json`, and `showcase/index.ts`
- [ ] MDX page created at `apps/docs/content/react/components/(navigation)/accordion.mdx`
- [ ] `pnpm run typecheck`, `pnpm run lint`, and `pnpm run test` pass cleanly
