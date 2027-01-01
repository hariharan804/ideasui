# Card Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `Card` (Compound)
- **Package:** `@ideasui/card`
- **Directory:** `packages/components/card/`
- **Primary Exports:** `Card`, `CardHeader`, `CardBody`, `CardFooter`, `CardMedia`, `CardTitle`, `CardDescription`
- **Category:** Display / Layout
- **Recipe Location:** `packages/core/theme/src/recipes/card/card.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/card/card.css`

### Purpose

`Card` is a modern, fully accessible, theme-aware surface container for IdeasUI applications. It groups related content — media, title, description, metadata, and actions — into a cohesive visual unit. It supports interactive (pressable/linkable) and static modes, multiple visual variants, hover/focus states, and a flexible compound slot architecture that adapts to any content layout.

Key Features:

- Compound architecture: `Card`, `CardHeader`, `CardBody`, `CardFooter`, `CardMedia`, `CardTitle`, `CardDescription`
- Visual variants: `elevated`, `outlined`, `filled`, `ghost`
- Color schemes: `default`, `primary`, `neutral`, `success`, `warning`, `danger`
- Size scale: `sm`, `md`, `lg`
- `isHoverable` — smooth lift + shadow transition on hover
- `isPressable` — makes the entire card a button (`role="button"`, keyboard + pointer interaction)
- `isLinkable` — wraps card in a native `<a>` for full-card navigation (SEO-correct)
- `isDisabled` — `aria-disabled` + reduced opacity + pointer-events none
- `isBlurred` — frosted glass backdrop-filter surface (modern glassmorphism)
- `radius` — per-card radius override (`none`, `sm`, `md`, `lg`, `xl`, `2xl`)
- `shadow` — per-card shadow override (`none`, `sm`, `md`, `lg`, `xl`)
- `CardMedia` — image/video slot with `aspectRatio`, `objectFit`, `isZoomed` on hover
- `CardHeader` / `CardFooter` — optional top/bottom sections with divider support
- `CardTitle` — semantic heading with configurable level (`h2`–`h6`)
- `CardDescription` — body text with line-clamp support
- Semantic OKLCH surface tokens — no hardcoded colors or `dark:` prefixes
- `data-slot` on every sub-component
- Zero-violation `vitest-axe` accessibility testing

### Modern UI Design Principles

- **Elevation through shadow + surface** — cards use `surface="raised"` + layered shadows to create depth without borders in elevated mode
- **Smooth hover lift** — `isHoverable` applies `translateY(-2px)` + shadow upgrade on hover, creating a tactile "lift" effect
- **Glassmorphism** — `isBlurred` applies `backdrop-filter: blur(12px)` + semi-transparent surface for modern frosted glass cards
- **Overflow clipping** — `CardMedia` images are always clipped to the card's radius via `overflow: hidden` on the root
- **Consistent spacing rhythm** — `CardHeader`, `CardBody`, `CardFooter` use the same horizontal padding; vertical padding is set per-slot
- **Dividers are opt-in** — `CardHeader` and `CardFooter` accept a `hasDivider` prop that renders a subtle separator line
- **Full-card links** — `isLinkable` wraps the entire card in `<a>` for SEO-correct card navigation (product cards, blog cards, etc.)

---

## 2. Package Architecture & Directory Map

```
packages/components/card/
├── src/
│   ├── card.tsx              ← Card root component
│   ├── card-header.tsx       ← CardHeader slot
│   ├── card-body.tsx         ← CardBody slot
│   ├── card-footer.tsx       ← CardFooter slot
│   ├── card-media.tsx        ← CardMedia slot (image/video)
│   ├── card-title.tsx        ← CardTitle slot (semantic heading)
│   ├── card-description.tsx  ← CardDescription slot
│   ├── card-context.ts       ← CardContext + hooks
│   ├── card.types.ts         ← Full TypeScript interfaces with JSDoc
│   └── index.ts              ← Barrel export (public API only)
├── __tests__/
│   └── card.test.tsx         ← Vitest + Testing Library + vitest-axe
├── stories/
│   └── card.stories.tsx      ← Storybook stories
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/
└── card.ts                   ← Tailwind Variants tv() recipe

packages/core/styles/src/components/
└── card.css                  ← Standalone BEM CSS rules
```

### Dependency Flow

```
@ideasui/card  → @ideasui/theme, @ideasui/utils
@ideasui/react → @ideasui/card (re-export in master barrel)
```

---

## 3. Component Architecture

`Card` is the context provider and root surface. Sub-components read `CardContext` for shared `size`, `variant`, `color`, `isDisabled`, and `isPressable` state. `CardMedia` is the only slot that renders outside the padding flow — it sits flush against the card edges.

### Slot Map

| Sub-Component     | `data-slot`        | Default Element | Notes                                                                           |
| ----------------- | ------------------ | --------------- | ------------------------------------------------------------------------------- |
| `Card`            | `card`             | `<div>`         | Root surface; `<a>` when `isLinkable`; `<div role="button">` when `isPressable` |
| `CardHeader`      | `card-header`      | `<div>`         | Top section — title, avatar, metadata                                           |
| `CardBody`        | `card-body`        | `<div>`         | Main content area — always present                                              |
| `CardFooter`      | `card-footer`      | `<div>`         | Bottom section — actions, tags, metadata                                        |
| `CardMedia`       | `card-media`       | `<figure>`      | Image/video container — flush to card edges                                     |
| `CardTitle`       | `card-title`       | `<h3>`          | Semantic heading — level configurable via `as`                                  |
| `CardDescription` | `card-description` | `<p>`           | Body text — supports `lineClamp`                                                |

### Anatomy

```
Card (root surface — div / a / div[role=button])
├── CardMedia (optional — flush top/bottom/sides)
│   └── <img> / <video> / render prop
├── CardHeader (optional)
│   ├── CardTitle
│   └── {header actions / avatar / badge}
├── CardBody (main content)
│   ├── CardTitle (if not in header)
│   ├── CardDescription
│   └── {any content}
└── CardFooter (optional)
    └── {action buttons / tags / metadata}
```

### Context

`CardContext` propagates `size`, `variant`, `color`, `isDisabled`, `isPressable`, `isHoverable` to all sub-components so they can adapt their spacing and typography without prop drilling.

### Usage Patterns

```
Pattern 1 — Simple content card
  <Card>
    <CardBody>
      <CardTitle>Title</CardTitle>
      <CardDescription>Description text.</CardDescription>
    </CardBody>
  </Card>

Pattern 2 — Media card (product / blog)
  <Card isHoverable>
    <CardMedia src="/image.jpg" alt="Product" aspectRatio="16/9" isZoomed />
    <CardBody>
      <CardTitle>Product name</CardTitle>
      <CardDescription>Short description.</CardDescription>
    </CardBody>
    <CardFooter>
      <Button size="sm">Add to cart</Button>
    </CardFooter>
  </Card>

Pattern 3 — Full-card link (SEO)
  <Card isLinkable href="/blog/post" isHoverable>
    <CardMedia src="/cover.jpg" alt="Post cover" aspectRatio="16/9" />
    <CardBody>
      <CardTitle as="h2">Blog post title</CardTitle>
      <CardDescription lineClamp={2}>Preview text...</CardDescription>
    </CardBody>
  </Card>

Pattern 4 — Pressable card (interactive selection)
  <Card isPressable onPress={() => setSelected(id)} isHoverable>
    <CardBody>
      <CardTitle>Plan name</CardTitle>
      <CardDescription>Plan details.</CardDescription>
    </CardBody>
  </Card>

Pattern 5 — Glassmorphism card
  <Card variant="filled" isBlurred>
    <CardBody>
      <CardTitle>Frosted glass</CardTitle>
    </CardBody>
  </Card>
```

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import {
  Card, CardHeader, CardBody, CardFooter,
  CardMedia, CardTitle, CardDescription,
} from '@ideasui/react';

// ── Minimal ──────────────────────────────────────────────────────
<Card>
  <CardBody>
    <CardTitle>Hello</CardTitle>
    <CardDescription>World</CardDescription>
  </CardBody>
</Card>

// ── Variants ─────────────────────────────────────────────────────
<Card variant="elevated">Elevated (default)</Card>
<Card variant="outlined">Outlined</Card>
<Card variant="filled">Filled</Card>
<Card variant="ghost">Ghost</Card>

// ── Colors ───────────────────────────────────────────────────────
<Card color="default">Default</Card>
<Card color="primary">Primary tint</Card>
<Card color="success">Success tint</Card>
<Card color="warning">Warning tint</Card>
<Card color="danger">Danger tint</Card>

// ── Sizes ────────────────────────────────────────────────────────
<Card size="sm"><CardBody><CardTitle>Small</CardTitle></CardBody></Card>
<Card size="md"><CardBody><CardTitle>Medium</CardTitle></CardBody></Card>
<Card size="lg"><CardBody><CardTitle>Large</CardTitle></CardBody></Card>

// ── Hoverable ────────────────────────────────────────────────────
<Card isHoverable>
  <CardBody><CardTitle>Hover me</CardTitle></CardBody>
</Card>

// ── Pressable ────────────────────────────────────────────────────
<Card isPressable onPress={() => console.log('pressed')}>
  <CardBody><CardTitle>Press me</CardTitle></CardBody>
</Card>

// ── Full-card link ────────────────────────────────────────────────
<Card isLinkable href="/product/1" isHoverable>
  <CardMedia src="/product.jpg" alt="Product" aspectRatio="4/3" isZoomed />
  <CardBody>
    <CardTitle as="h2">Product name</CardTitle>
    <CardDescription lineClamp={2}>Short description of the product.</CardDescription>
  </CardBody>
  <CardFooter>
    <span className="text-lg font-bold text-content-primary">$49.00</span>
  </CardFooter>
</Card>

// ── With header + footer ──────────────────────────────────────────
<Card>
  <CardHeader hasDivider>
    <CardTitle>Card title</CardTitle>
    <Badge color="success" variant="soft">Active</Badge>
  </CardHeader>
  <CardBody>
    <CardDescription>Main content area.</CardDescription>
  </CardBody>
  <CardFooter hasDivider justify="end">
    <Button variant="ghost" color="neutral" size="sm">Cancel</Button>
    <Button variant="solid" color="primary" size="sm">Confirm</Button>
  </CardFooter>
</Card>

// ── Media positions ───────────────────────────────────────────────
<Card>
  <CardMedia src="/img.jpg" alt="Top media" aspectRatio="16/9" position="top" />
  <CardBody><CardTitle>Top media</CardTitle></CardBody>
</Card>

<Card>
  <CardBody><CardTitle>Bottom media</CardTitle></CardBody>
  <CardMedia src="/img.jpg" alt="Bottom media" aspectRatio="16/9" position="bottom" />
</Card>

// ── Zoom on hover ─────────────────────────────────────────────────
<Card isHoverable>
  <CardMedia src="/img.jpg" alt="Zooms on hover" aspectRatio="16/9" isZoomed />
  <CardBody><CardTitle>Zoom effect</CardTitle></CardBody>
</Card>

// ── Glassmorphism ─────────────────────────────────────────────────
<Card variant="filled" isBlurred className="bg-white/10 border border-white/20">
  <CardBody>
    <CardTitle>Frosted glass card</CardTitle>
    <CardDescription>Modern glassmorphism effect.</CardDescription>
  </CardBody>
</Card>

// ── Disabled ─────────────────────────────────────────────────────
<Card isDisabled>
  <CardBody><CardTitle>Disabled card</CardTitle></CardBody>
</Card>

// ── Custom radius + shadow ────────────────────────────────────────
<Card radius="2xl" shadow="xl">
  <CardBody><CardTitle>Custom radius + shadow</CardTitle></CardBody>
</Card>

// ── Render prop media (Next.js Image) ─────────────────────────────
<Card isHoverable>
  <CardMedia
    alt="Next.js image"
    aspectRatio="16/9"
    renderMedia={(props) => (
      <NextImage src="/photo.jpg" fill className="object-cover" {...props} />
    )}
  />
  <CardBody><CardTitle>Next.js Image</CardTitle></CardBody>
</Card>
```

### TypeScript Definition (`card.types.ts`)

```tsx
import type {
  AnchorHTMLAttributes,
  CSSProperties,
  ElementType,
  HTMLAttributes,
  ReactNode,
} from 'react';

export type CardVariant = 'elevated' | 'outlined' | 'filled' | 'ghost';
export type CardColor = 'default' | 'primary' | 'neutral' | 'success' | 'warning' | 'danger';
export type CardSize = 'sm' | 'md' | 'lg';
export type CardRadius = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export type CardShadow = 'none' | 'sm' | 'md' | 'lg' | 'xl';
export type CardAspectRatio = '1/1' | '4/3' | '16/9' | '21/9' | '3/4' | '9/16' | string;
export type CardObjectFit = 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
export type CardMediaPosition = 'top' | 'bottom';
export type CardFooterJustify = 'start' | 'center' | 'end' | 'between';

export interface CardMediaRenderProps {
  readonly className?: string;
  readonly alt?: string;
  readonly style?: CSSProperties;
}

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** Visual style variant. @default 'elevated' */
  readonly variant?: CardVariant;
  /** Color tint scheme. @default 'default' */
  readonly color?: CardColor;
  /** Size scale — controls padding and typography. @default 'md' */
  readonly size?: CardSize;
  /** Border radius override. */
  readonly radius?: CardRadius;
  /** Box shadow override. */
  readonly shadow?: CardShadow;
  /** Adds hover lift + shadow transition. @default false */
  readonly isHoverable?: boolean;
  /** Makes the card a pressable button. @default false */
  readonly isPressable?: boolean;
  /** Callback for pressable cards. */
  readonly onPress?: () => void;
  /** Wraps the card in a native `<a>` for full-card navigation. @default false */
  readonly isLinkable?: boolean;
  /** `href` for linkable cards. Required when `isLinkable=true`. */
  readonly href?: string;
  /** `target` for linkable cards. */
  readonly target?: string;
  /** `rel` for linkable cards — merged with security defaults when `target="_blank"`. */
  readonly rel?: string;
  /** Disables the card. @default false */
  readonly isDisabled?: boolean;
  /** Frosted glass backdrop-filter effect. @default false */
  readonly isBlurred?: boolean;
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly children?: ReactNode;
}

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  /** Renders a bottom divider line. @default false */
  readonly hasDivider?: boolean;
  readonly className?: string;
  readonly children?: ReactNode;
}

export interface CardBodyProps extends HTMLAttributes<HTMLDivElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}

export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  /** Renders a top divider line. @default false */
  readonly hasDivider?: boolean;
  /** Horizontal alignment of footer content. @default 'start' */
  readonly justify?: CardFooterJustify;
  readonly className?: string;
  readonly children?: ReactNode;
}

export interface CardMediaProps extends HTMLAttributes<HTMLElement> {
  /** Image `src`. Used when rendering a native `<img>`. */
  readonly src?: string;
  /** Alt text — required for accessibility. */
  readonly alt: string;
  /** Aspect ratio of the media container. @default '16/9' */
  readonly aspectRatio?: CardAspectRatio;
  /** CSS `object-fit` for the image. @default 'cover' */
  readonly objectFit?: CardObjectFit;
  /** Position of the media slot relative to other card slots. @default 'top' */
  readonly position?: CardMediaPosition;
  /** Scales the image up on card hover (requires `isHoverable` on parent Card). @default false */
  readonly isZoomed?: boolean;
  /**
   * Render prop for custom image components (Next.js Image, etc.).
   * Receives `CardMediaRenderProps` and must render an image element.
   */
  readonly renderMedia?: (props: CardMediaRenderProps) => ReactNode;
  readonly className?: string;
  readonly style?: CSSProperties;
}

export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Heading level. @default 'h3' */
  readonly as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  readonly className?: string;
  readonly children?: ReactNode;
}

export interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  /** Clamps text to N lines with ellipsis. */
  readonly lineClamp?: 1 | 2 | 3 | 4 | 5 | 6;
  readonly className?: string;
  readonly children?: ReactNode;
}
```

---

## 5. Design Tokens & Recipe (`packages/core/theme/src/recipes/card/card.ts`)

```tsx
import { tv, type VariantProps } from 'tailwind-variants';

export const card = tv({
  slots: {
    root: [
      'relative flex flex-col box-border overflow-hidden',
      'transition-all duration-200 ease-out',
      'outline-none',
    ],
    header: 'flex items-center gap-3 shrink-0',
    body: 'flex flex-col flex-1 gap-2 overflow-y-auto',
    footer: 'flex items-center gap-3 shrink-0',
    media: 'relative w-full shrink-0 overflow-hidden',
    mediaInner: 'w-full h-full object-cover transition-transform duration-300 ease-out',
    title: 'font-semibold leading-snug text-content-primary',
    description: 'leading-relaxed text-content-secondary',
  },

  variants: {
    variant: {
      elevated: {
        root: 'bg-surface-raised shadow-md border-0',
      },
      outlined: {
        root: 'bg-surface-default border border-border-default shadow-none',
      },
      filled: {
        root: 'bg-surface-muted border-0 shadow-none',
      },
      ghost: {
        root: 'bg-transparent border-0 shadow-none',
      },
    },

    color: {
      default: {},
      primary: { root: 'bg-primary-subtle border-primary/20' },
      neutral: { root: 'bg-neutral-subtle border-neutral/20' },
      success: { root: 'bg-success-subtle border-success/20' },
      warning: { root: 'bg-warning-subtle border-warning/20' },
      danger: { root: 'bg-danger-subtle  border-danger/20' },
    },

    size: {
      sm: {
        header: 'px-4 pt-4 pb-2',
        body: 'px-4 py-3',
        footer: 'px-4 pb-4 pt-2',
        title: 'text-sm',
        description: 'text-xs',
      },
      md: {
        header: 'px-5 pt-5 pb-3',
        body: 'px-5 py-4',
        footer: 'px-5 pb-5 pt-3',
        title: 'text-base',
        description: 'text-sm',
      },
      lg: {
        header: 'px-6 pt-6 pb-4',
        body: 'px-6 py-5',
        footer: 'px-6 pb-6 pt-4',
        title: 'text-lg',
        description: 'text-sm',
      },
    },

    radius: {
      none: { root: 'rounded-none' },
      sm: { root: 'rounded-sm' },
      md: { root: 'rounded-md' },
      lg: { root: 'rounded-lg' },
      xl: { root: 'rounded-xl' },
      '2xl': { root: 'rounded-2xl' },
    },

    shadow: {
      none: { root: 'shadow-none' },
      sm: { root: 'shadow-sm' },
      md: { root: 'shadow-md' },
      lg: { root: 'shadow-lg' },
      xl: { root: 'shadow-xl' },
    },

    isHoverable: {
      true: {
        root: [
          'cursor-pointer',
          'hover:-translate-y-0.5 hover:shadow-lg',
          'active:translate-y-0 active:shadow-md',
        ],
      },
    },

    isPressable: {
      true: {
        root: [
          'cursor-pointer select-none',
          'active:scale-[0.98] active:shadow-sm',
          'focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2',
        ],
      },
    },

    isDisabled: {
      true: {
        root: 'opacity-50 pointer-events-none cursor-not-allowed',
      },
    },

    isBlurred: {
      true: {
        root: 'backdrop-blur-md backdrop-saturate-150',
      },
    },

    isZoomed: {
      true: {
        mediaInner: 'group-hover/card:scale-110',
      },
    },

    footerJustify: {
      start: { footer: 'justify-start' },
      center: { footer: 'justify-center' },
      end: { footer: 'justify-end' },
      between: { footer: 'justify-between' },
    },

    hasDivider: {
      true: {},
    },
  },

  compoundVariants: [
    // outlined + color — border color override
    { variant: 'outlined', color: 'primary', class: { root: 'border-primary/30' } },
    { variant: 'outlined', color: 'success', class: { root: 'border-success/30' } },
    { variant: 'outlined', color: 'warning', class: { root: 'border-warning/30' } },
    { variant: 'outlined', color: 'danger', class: { root: 'border-danger/30' } },

    // hoverable + elevated — shadow upgrade
    { isHoverable: true, variant: 'elevated', class: { root: 'hover:shadow-xl' } },

    // hoverable + outlined — add shadow on hover
    {
      isHoverable: true,
      variant: 'outlined',
      class: { root: 'hover:shadow-md hover:border-border-strong' },
    },

    // header divider
    { hasDivider: true, class: { header: 'border-b border-border-default' } },
  ],

  defaultVariants: {
    variant: 'elevated',
    color: 'default',
    size: 'md',
    radius: 'xl',
    isHoverable: false,
    isPressable: false,
    isDisabled: false,
    isBlurred: false,
    footerJustify: 'start',
  },
});

export type CardVariants = VariantProps<typeof card>;
export type CardReturnType = ReturnType<typeof card>;
```

---

## 6. Context (`card-context.ts`)

```tsx
import { createContext, useContext } from 'react';
import type { CardColor, CardSize, CardVariant } from './card.types';

export interface CardContextValue {
  readonly variant: CardVariant;
  readonly color: CardColor;
  readonly size: CardSize;
  readonly isDisabled: boolean;
  readonly isPressable: boolean;
  readonly isHoverable: boolean;
}

export const CardContext = createContext<CardContextValue | null>(null);

/** Nullable hook — sub-components degrade gracefully when used outside Card. */
export function useCardContext(): CardContextValue | null {
  return useContext(CardContext);
}

/** Throwing hook — used where Card context is strictly required. */
export function useRequiredCardContext(): CardContextValue {
  const ctx = useContext(CardContext);
  if (!ctx) throw new Error('[IdeasUI] CardHeader/CardBody/CardFooter must be used inside a Card.');
  return ctx;
}
```

---

## 7. Component Implementation

### Card (`card.tsx`)

```tsx
'use client';

import type { CardProps } from './card.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { card as cardRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';
import { CardContext } from './card-context';

function resolveRel(rel: string | undefined, target: string | undefined): string | undefined {
  const parts = new Set(rel ? rel.split(/\s+/) : []);
  if (target === '_blank') {
    parts.add('noopener');
    parts.add('noreferrer');
  }
  return parts.size > 0 ? [...parts].join(' ') : undefined;
}

export const Card = forwardRef<HTMLElement, CardProps>(
  (
    {
      variant = 'elevated',
      color = 'default',
      size = 'md',
      radius = 'xl',
      shadow,
      isHoverable = false,
      isPressable = false,
      onPress,
      isLinkable = false,
      href,
      target,
      rel,
      isDisabled = false,
      isBlurred = false,
      className,
      style,
      children,
      ...properties
    },
    reference,
  ): JSX.Element => {
    const styles = cardRecipe({
      variant,
      color,
      size,
      radius,
      shadow,
      isHoverable,
      isPressable,
      isDisabled,
      isBlurred,
    });

    const rootClass = cn(styles.root(), 'group/card', className);

    const ctx = { variant, color, size, isDisabled, isPressable, isHoverable };

    if (isLinkable && href) {
      return (
        <CardContext.Provider value={ctx}>
          <a
            ref={reference as React.Ref<HTMLAnchorElement>}
            href={href}
            target={target}
            rel={resolveRel(rel, target)}
            className={rootClass}
            data-slot="card"
            data-disabled={isDisabled || undefined}
            aria-disabled={isDisabled ? 'true' : undefined}
            tabIndex={isDisabled ? -1 : undefined}
            style={style}
            {...(properties as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
          >
            {children}
          </a>
        </CardContext.Provider>
      );
    }

    if (isPressable) {
      return (
        <CardContext.Provider value={ctx}>
          <div
            ref={reference as React.Ref<HTMLDivElement>}
            role="button"
            tabIndex={isDisabled ? -1 : 0}
            aria-disabled={isDisabled ? 'true' : undefined}
            className={rootClass}
            data-slot="card"
            data-disabled={isDisabled || undefined}
            style={style}
            onClick={isDisabled ? undefined : onPress}
            onKeyDown={(e) => {
              if (!isDisabled && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                onPress?.();
              }
            }}
            {...(properties as React.HTMLAttributes<HTMLDivElement>)}
          >
            {children}
          </div>
        </CardContext.Provider>
      );
    }

    return (
      <CardContext.Provider value={ctx}>
        <div
          ref={reference as React.Ref<HTMLDivElement>}
          className={rootClass}
          data-slot="card"
          data-disabled={isDisabled || undefined}
          aria-disabled={isDisabled ? 'true' : undefined}
          style={style}
          {...(properties as React.HTMLAttributes<HTMLDivElement>)}
        >
          {children}
        </div>
      </CardContext.Provider>
    );
  },
);

Card.displayName = 'IdeasUI.Card';
```

### CardHeader (`card-header.tsx`)

```tsx
'use client';

import type { CardHeaderProps } from './card.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { card as cardRecipe } from '@ideasui/theme/recipes';
import { useRequiredCardContext } from './card-context';
import { cn } from '@ideasui/utils';

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ hasDivider = false, className, children, ...properties }, reference): JSX.Element => {
    const { size } = useRequiredCardContext();
    const styles = cardRecipe({ size, hasDivider });
    return (
      <div
        ref={reference}
        className={cn(styles.header(), className)}
        data-slot="card-header"
        {...properties}
      >
        {children}
      </div>
    );
  },
);
CardHeader.displayName = 'IdeasUI.CardHeader';
```

### CardBody (`card-body.tsx`)

```tsx
'use client';

import type { CardBodyProps } from './card.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { card as cardRecipe } from '@ideasui/theme/recipes';
import { useRequiredCardContext } from './card-context';
import { cn } from '@ideasui/utils';

export const CardBody = forwardRef<HTMLDivElement, CardBodyProps>(
  ({ className, children, ...properties }, reference): JSX.Element => {
    const { size } = useRequiredCardContext();
    const styles = cardRecipe({ size });
    return (
      <div
        ref={reference}
        className={cn(styles.body(), className)}
        data-slot="card-body"
        {...properties}
      >
        {children}
      </div>
    );
  },
);
CardBody.displayName = 'IdeasUI.CardBody';
```

### CardFooter (`card-footer.tsx`)

```tsx
'use client';

import type { CardFooterProps } from './card.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { card as cardRecipe } from '@ideasui/theme/recipes';
import { useRequiredCardContext } from './card-context';
import { cn } from '@ideasui/utils';

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  (
    { hasDivider = false, justify = 'start', className, children, ...properties },
    reference,
  ): JSX.Element => {
    const { size } = useRequiredCardContext();
    const styles = cardRecipe({ size, hasDivider, footerJustify: justify });
    return (
      <div
        ref={reference}
        className={cn(styles.footer(), className)}
        data-slot="card-footer"
        {...properties}
      >
        {children}
      </div>
    );
  },
);
CardFooter.displayName = 'IdeasUI.CardFooter';
```

### CardMedia (`card-media.tsx`)

```tsx
'use client';

import type { CardMediaProps } from './card.types';
import type { CSSProperties, JSX } from 'react';

import { forwardRef } from 'react';
import { card as cardRecipe } from '@ideasui/theme/recipes';
import { useCardContext } from './card-context';
import { cn } from '@ideasui/utils';

export const CardMedia = forwardRef<HTMLElement, CardMediaProps>(
  (
    {
      src,
      alt,
      aspectRatio = '16/9',
      objectFit = 'cover',
      position = 'top',
      isZoomed = false,
      renderMedia,
      className,
      style,
      ...properties
    },
    reference,
  ): JSX.Element => {
    const ctx = useCardContext();
    const styles = cardRecipe({ isZoomed });

    const containerStyle: CSSProperties = {
      aspectRatio,
      ...style,
    };

    const imgClass = cn(styles.mediaInner(), `object-${objectFit}`);

    return (
      <figure
        ref={reference as React.Ref<HTMLElement>}
        className={cn(styles.media(), className)}
        data-slot="card-media"
        data-position={position}
        style={containerStyle}
        {...(properties as React.HTMLAttributes<HTMLElement>)}
      >
        {renderMedia ? (
          renderMedia({ className: imgClass, alt, style: { width: '100%', height: '100%' } })
        ) : src ? (
          <img src={src} alt={alt} className={cn(imgClass, 'h-full w-full')} />
        ) : null}
      </figure>
    );
  },
);
CardMedia.displayName = 'IdeasUI.CardMedia';
```

### CardTitle (`card-title.tsx`)

```tsx
'use client';

import type { CardTitleProps } from './card.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { card as cardRecipe } from '@ideasui/theme/recipes';
import { useRequiredCardContext } from './card-context';
import { cn } from '@ideasui/utils';

export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ as: Tag = 'h3', className, children, ...properties }, reference): JSX.Element => {
    const { size } = useRequiredCardContext();
    const styles = cardRecipe({ size });
    return (
      <Tag
        ref={reference}
        className={cn(styles.title(), className)}
        data-slot="card-title"
        {...properties}
      >
        {children}
      </Tag>
    );
  },
);
CardTitle.displayName = 'IdeasUI.CardTitle';
```

### CardDescription (`card-description.tsx`)

```tsx
'use client';

import type { CardDescriptionProps } from './card.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { card as cardRecipe } from '@ideasui/theme/recipes';
import { useRequiredCardContext } from './card-context';
import { cn } from '@ideasui/utils';

const lineClampMap: Record<number, string> = {
  1: 'line-clamp-1',
  2: 'line-clamp-2',
  3: 'line-clamp-3',
  4: 'line-clamp-4',
  5: 'line-clamp-5',
  6: 'line-clamp-6',
};

export const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ lineClamp, className, children, ...properties }, reference): JSX.Element => {
    const { size } = useRequiredCardContext();
    const styles = cardRecipe({ size });
    return (
      <p
        ref={reference}
        className={cn(styles.description(), lineClamp ? lineClampMap[lineClamp] : '', className)}
        data-slot="card-description"
        {...properties}
      >
        {children}
      </p>
    );
  },
);
CardDescription.displayName = 'IdeasUI.CardDescription';
```

### Barrel Export (`index.ts`)

```tsx
export { Card } from './card';
export { CardHeader } from './card-header';
export { CardBody } from './card-body';
export { CardFooter } from './card-footer';
export { CardMedia } from './card-media';
export { CardTitle } from './card-title';
export { CardDescription } from './card-description';

export type {
  CardProps,
  CardHeaderProps,
  CardBodyProps,
  CardFooterProps,
  CardMediaProps,
  CardTitleProps,
  CardDescriptionProps,
  CardVariant,
  CardColor,
  CardSize,
  CardRadius,
  CardShadow,
  CardAspectRatio,
  CardObjectFit,
  CardMediaPosition,
  CardFooterJustify,
  CardMediaRenderProps,
} from './card.types';
```

---

## 8. Standalone BEM CSS Specification (`packages/core/theme/src/recipes/card/card.css`)

```css
/* ─── Card root ───────────────────────────────────────────────── */
.ideasui-card {
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  overflow: hidden;
  transition:
    transform 200ms ease-out,
    box-shadow 200ms ease-out,
    opacity 200ms ease-out;
  outline: none;
}

/* ─── Variants ────────────────────────────────────────────────── */
.ideasui-card--elevated {
  background-color: oklch(var(---ideasui-color-surface-raised));
  box-shadow: var(--ideasui-shadow-md);
  border: none;
}
.ideasui-card--outlined {
  background-color: oklch(var(---ideasui-color-surface-default));
  border: 1px solid oklch(var(---ideasui-color-border-default));
  box-shadow: none;
}
.ideasui-card--filled {
  background-color: oklch(var(---ideasui-color-surface-muted));
  border: none;
  box-shadow: none;
}
.ideasui-card--ghost {
  background-color: transparent;
  border: none;
  box-shadow: none;
}

/* ─── Color tints ─────────────────────────────────────────────── */
.ideasui-card--primary {
  background-color: oklch(var(---ideasui-color-primary-subtle));
}
.ideasui-card--neutral {
  background-color: oklch(var(---ideasui-color-neutral-subtle));
}
.ideasui-card--success {
  background-color: oklch(var(---ideasui-color-success-subtle));
}
.ideasui-card--warning {
  background-color: oklch(var(---ideasui-color-warning-subtle));
}
.ideasui-card--danger {
  background-color: oklch(var(---ideasui-color-danger-subtle));
}

/* ─── Radius ──────────────────────────────────────────────────── */
.ideasui-card--radius-none {
  border-radius: 0;
}
.ideasui-card--radius-sm {
  border-radius: var(--ideasui-radius-sm);
}
.ideasui-card--radius-md {
  border-radius: var(--ideasui-radius-md);
}
.ideasui-card--radius-lg {
  border-radius: var(--ideasui-radius-lg);
}
.ideasui-card--radius-xl {
  border-radius: var(--ideasui-radius-xl);
}
.ideasui-card--radius-2xl {
  border-radius: var(--ideasui-radius-2xl);
}

/* ─── Shadow overrides ────────────────────────────────────────── */
.ideasui-card--shadow-none {
  box-shadow: none;
}
.ideasui-card--shadow-sm {
  box-shadow: var(--ideasui-shadow-sm);
}
.ideasui-card--shadow-md {
  box-shadow: var(--ideasui-shadow-md);
}
.ideasui-card--shadow-lg {
  box-shadow: var(--ideasui-shadow-lg);
}
.ideasui-card--shadow-xl {
  box-shadow: var(--ideasui-shadow-xl);
}

/* ─── Hoverable ───────────────────────────────────────────────── */
.ideasui-card--hoverable {
  cursor: pointer;
}
.ideasui-card--hoverable:hover {
  transform: translateY(-2px);
  box-shadow: var(--ideasui-shadow-xl);
}
.ideasui-card--hoverable:active {
  transform: translateY(0);
  box-shadow: var(--ideasui-shadow-md);
}
.ideasui-card--hoverable.ideasui-card--outlined:hover {
  box-shadow: var(--ideasui-shadow-md);
  border-color: oklch(var(---ideasui-color-border-strong));
}

/* ─── Pressable ───────────────────────────────────────────────── */
.ideasui-card--pressable {
  cursor: pointer;
  user-select: none;
}
.ideasui-card--pressable:active {
  transform: scale(0.98);
  box-shadow: var(--ideasui-shadow-sm);
}
.ideasui-card--pressable:focus-visible {
  outline: 2px solid oklch(var(---ideasui-color-focus));
  outline-offset: 2px;
}

/* ─── Disabled ────────────────────────────────────────────────── */
.ideasui-card--disabled {
  opacity: 0.5;
  pointer-events: none;
  cursor: not-allowed;
}

/* ─── Blurred (glassmorphism) ─────────────────────────────────── */
.ideasui-card--blurred {
  backdrop-filter: blur(12px) saturate(150%);
  -webkit-backdrop-filter: blur(12px) saturate(150%);
}

/* ─── CardHeader ──────────────────────────────────────────────── */
.ideasui-card__header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-shrink: 0;
}
.ideasui-card__header--divider {
  border-bottom: 1px solid oklch(var(---ideasui-color-border-default));
}

/* Size padding */
.ideasui-card--sm .ideasui-card__header {
  padding: 1rem 1rem 0.5rem;
}
.ideasui-card--md .ideasui-card__header {
  padding: 1.25rem 1.25rem 0.75rem;
}
.ideasui-card--lg .ideasui-card__header {
  padding: 1.5rem 1.5rem 1rem;
}

/* ─── CardBody ────────────────────────────────────────────────── */
.ideasui-card__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 0.5rem;
  overflow-y: auto;
}

.ideasui-card--sm .ideasui-card__body {
  padding: 0.75rem 1rem;
}
.ideasui-card--md .ideasui-card__body {
  padding: 1rem 1.25rem;
}
.ideasui-card--lg .ideasui-card__body {
  padding: 1.25rem 1.5rem;
}

/* ─── CardFooter ──────────────────────────────────────────────── */
.ideasui-card__footer {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-shrink: 0;
}
.ideasui-card__footer--divider {
  border-top: 1px solid oklch(var(---ideasui-color-border-default));
}
.ideasui-card__footer--start {
  justify-content: flex-start;
}
.ideasui-card__footer--center {
  justify-content: center;
}
.ideasui-card__footer--end {
  justify-content: flex-end;
}
.ideasui-card__footer--between {
  justify-content: space-between;
}

.ideasui-card--sm .ideasui-card__footer {
  padding: 0.5rem 1rem 1rem;
}
.ideasui-card--md .ideasui-card__footer {
  padding: 0.75rem 1.25rem 1.25rem;
}
.ideasui-card--lg .ideasui-card__footer {
  padding: 1rem 1.5rem 1.5rem;
}

/* ─── CardMedia ───────────────────────────────────────────────── */
.ideasui-card__media {
  position: relative;
  width: 100%;
  flex-shrink: 0;
  overflow: hidden;
}

.ideasui-card__media img,
.ideasui-card__media video {
  width: 100%;
  height: 100%;
  display: block;
  transition: transform 300ms ease-out;
}

.ideasui-card--hoverable:hover .ideasui-card__media--zoomed img,
.ideasui-card--hoverable:hover .ideasui-card__media--zoomed video {
  transform: scale(1.1);
}

/* ─── CardTitle ───────────────────────────────────────────────── */
.ideasui-card__title {
  font-weight: 600;
  line-height: 1.375;
  color: oklch(var(---ideasui-color-content-primary));
}
.ideasui-card--sm .ideasui-card__title {
  font-size: var(--ideasui-font-size-sm);
}
.ideasui-card--md .ideasui-card__title {
  font-size: var(--ideasui-font-size-base);
}
.ideasui-card--lg .ideasui-card__title {
  font-size: var(--ideasui-font-size-lg);
}

/* ─── CardDescription ─────────────────────────────────────────── */
.ideasui-card__description {
  line-height: 1.625;
  color: oklch(var(---ideasui-color-content-secondary));
  font-size: var(--ideasui-font-size-sm);
}

/* ─── prefers-reduced-motion ──────────────────────────────────── */
@media (prefers-reduced-motion: reduce) {
  .ideasui-card,
  .ideasui-card__media img,
  .ideasui-card__media video {
    transition: none;
  }
  .ideasui-card--hoverable:hover {
    transform: none;
  }
  .ideasui-card--pressable:active {
    transform: none;
  }
}
```

---

## 9. All Variants Reference

### Visual Variants

| `variant`            | Background        | Border               | Shadow      | Use case                                             |
| -------------------- | ----------------- | -------------------- | ----------- | ---------------------------------------------------- |
| `elevated` (default) | `surface-raised`  | none                 | `shadow-md` | Standard cards, product cards, content cards         |
| `outlined`           | `surface-default` | `border-default` 1px | none        | Form sections, settings panels, subtle grouping      |
| `filled`             | `surface-muted`   | none                 | none        | Secondary cards, sidebar items, quiet containers     |
| `ghost`              | transparent       | none                 | none        | Inline content grouping, no visual separation needed |

### Color Tints

| `color`             | Background token | Use case                             |
| ------------------- | ---------------- | ------------------------------------ |
| `default` (default) | variant surface  | Standard — no tint                   |
| `primary`           | `primary-subtle` | Selected state, featured card        |
| `neutral`           | `neutral-subtle` | Muted informational card             |
| `success`           | `success-subtle` | Success state, confirmation card     |
| `warning`           | `warning-subtle` | Warning notice card                  |
| `danger`            | `danger-subtle`  | Error state, destructive action card |

### Sizes

| `size`         | Body padding | Title size  | Description size |
| -------------- | ------------ | ----------- | ---------------- |
| `sm`           | `px-4 py-3`  | `text-sm`   | `text-xs`        |
| `md` (default) | `px-5 py-4`  | `text-base` | `text-sm`        |
| `lg`           | `px-6 py-5`  | `text-lg`   | `text-sm`        |

### Radius

| `radius` | Value                  | Default |
| -------- | ---------------------- | ------- |
| `none`   | `0`                    | —       |
| `sm`     | `--ideasui-radius-sm`  | —       |
| `md`     | `--ideasui-radius-md`  | —       |
| `lg`     | `--ideasui-radius-lg`  | —       |
| `xl`     | `--ideasui-radius-xl`  | ✓       |
| `2xl`    | `--ideasui-radius-2xl` | —       |

### Interactive Modes

| Prop          | Element               | Keyboard          | Use case                                  |
| ------------- | --------------------- | ----------------- | ----------------------------------------- |
| _(none)_      | `<div>`               | Not focusable     | Static display card                       |
| `isHoverable` | `<div>`               | Not focusable     | Visual feedback only — hover lift         |
| `isPressable` | `<div role="button">` | `Enter` + `Space` | Selection, toggle, action trigger         |
| `isLinkable`  | `<a href>`            | `Enter`           | Navigation — product, blog, profile cards |

### `CardMedia` Aspect Ratios

| Value              | Ratio         | Use case                      |
| ------------------ | ------------- | ----------------------------- |
| `'16/9'` (default) | Widescreen    | Blog covers, video thumbnails |
| `'4/3'`            | Classic photo | Product images                |
| `'1/1'`            | Square        | Avatar cards, profile cards   |
| `'3/4'`            | Portrait      | Book covers, poster cards     |
| `'21/9'`           | Ultrawide     | Hero banners                  |
| `'9/16'`           | Vertical      | Mobile-first story cards      |
| any string         | Custom        | `'2/1'`, `'5/4'`, etc.        |

---

## 10. Behavior Rules

| Behavior                      | Rule                                                                                                                                                                      |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Default element               | `<div>` — static, non-interactive                                                                                                                                         |
| `isLinkable=true`             | Root renders as `<a href>` — `href` is required. `rel="noopener noreferrer"` auto-merged when `target="_blank"`                                                           |
| `isPressable=true`            | Root renders as `<div role="button" tabIndex={0}>` — `Enter` and `Space` trigger `onPress`                                                                                |
| `isHoverable` + `isPressable` | Both can coexist — hover lift + press scale both apply                                                                                                                    |
| `isHoverable` + `isLinkable`  | Both can coexist — hover lift applies to the `<a>` element                                                                                                                |
| `isDisabled`                  | `opacity-50 pointer-events-none` — `aria-disabled="true"` on root. `tabIndex={-1}` on pressable/linkable cards                                                            |
| `isBlurred`                   | `backdrop-filter: blur(12px)` — requires a non-opaque background to be visible. Consumer sets `bg-white/10` or similar via `className`                                    |
| `CardMedia isZoomed`          | Image scales to `scale(1.1)` on `.group/card:hover` — requires `isHoverable` on parent `Card` to trigger                                                                  |
| `CardMedia position`          | `position` is a data attribute only — actual DOM order controls visual position. Place `<CardMedia>` before or after `<CardBody>` in JSX                                  |
| `CardTitle as`                | Defaults to `h3` — consumer sets `as="h2"` for top-level cards in a page section                                                                                          |
| `CardDescription lineClamp`   | Applies `line-clamp-{n}` — text is truncated with ellipsis. Full text remains in DOM for screen readers                                                                   |
| `CardHeader hasDivider`       | Adds `border-bottom` to the header slot                                                                                                                                   |
| `CardFooter hasDivider`       | Adds `border-top` to the footer slot                                                                                                                                      |
| `CardFooter justify`          | Controls `justify-content` of the footer flex container                                                                                                                   |
| Context propagation           | `size`, `variant`, `color`, `isDisabled`, `isPressable`, `isHoverable` propagated via `CardContext`                                                                       |
| Sub-components outside `Card` | `CardHeader`, `CardBody`, `CardFooter`, `CardTitle`, `CardDescription` throw if used outside `Card` (throwing hook). `CardMedia` uses nullable hook — degrades gracefully |
| `group/card` class            | Applied to root — enables `group-hover/card:` Tailwind utilities on `CardMedia` zoom                                                                                      |
| `displayName`                 | Set on all 7 sub-components                                                                                                                                               |
| `data-slot`                   | `card`, `card-header`, `card-body`, `card-footer`, `card-media`, `card-title`, `card-description`                                                                         |

---

## 11. Accessibility Requirements (WCAG 2.1 AA)

- **Static card** (`<div>`): No interactive role. Screen readers read content in DOM order. Ensure `CardTitle` uses the correct heading level for the page outline.
- **Pressable card** (`role="button"`): Keyboard accessible via `Tab` + `Enter`/`Space`. `aria-disabled="true"` when disabled. `tabIndex={-1}` when disabled removes from tab order.
- **Linkable card** (`<a href>`): Native anchor — fully keyboard accessible, right-click works, crawlable. `aria-disabled="true"` + `tabIndex={-1}` when disabled. `rel="noopener noreferrer"` auto-applied when `target="_blank"`.
- **`CardTitle` heading level**: Default is `h3`. Set `as="h2"` for cards that are the primary heading of a section. Never skip heading levels. The heading level must fit the page document outline.
- **`CardDescription lineClamp`**: Truncated text is visible only to sighted users. The full text remains in the DOM — screen readers announce the complete text. Do not use `aria-label` to duplicate truncated text.
- **`CardMedia alt`**: Required prop — always provide descriptive alt text. For decorative images, pass `alt=""`.
- **`CardMedia renderMedia`**: When using Next.js `<Image>` or similar, the `alt` prop from `CardMediaRenderProps` must be forwarded to the underlying `<img>`.
- **`isBlurred`**: Frosted glass effect does not affect accessibility. Ensure text contrast meets 4.5:1 against the blurred background.
- **Focus ring**: Pressable cards show `focus-visible` ring using `--ideasui-color-focus` token — not shown on mouse click.
- **`prefers-reduced-motion`**: Hover lift (`translateY`), press scale, and media zoom transitions are all suppressed via `@media (prefers-reduced-motion: reduce)`.
- **Card groups**: When rendering a grid of cards, wrap in `<ul>` + `<li>` for list semantics, or use `role="list"` + `role="listitem"` on the grid container and cards.

```tsx
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { Card, CardBody, CardTitle, CardDescription, CardMedia, CardFooter } from '../src';

it('static card has zero a11y violations', async () => {
  const { container } = render(
    <Card>
      <CardBody>
        <CardTitle>Title</CardTitle>
        <CardDescription>Description</CardDescription>
      </CardBody>
    </Card>,
  );
  expect(await axe(container)).toHaveNoViolations();
});

it('pressable card has zero a11y violations', async () => {
  const { container } = render(
    <Card isPressable onPress={() => {}}>
      <CardBody>
        <CardTitle>Press me</CardTitle>
      </CardBody>
    </Card>,
  );
  expect(await axe(container)).toHaveNoViolations();
});

it('linkable card has zero a11y violations', async () => {
  const { container } = render(
    <Card isLinkable href="/product/1">
      <CardBody>
        <CardTitle>Product</CardTitle>
      </CardBody>
    </Card>,
  );
  expect(await axe(container)).toHaveNoViolations();
});

it('disabled card has zero a11y violations', async () => {
  const { container } = render(
    <Card isDisabled>
      <CardBody>
        <CardTitle>Disabled</CardTitle>
      </CardBody>
    </Card>,
  );
  expect(await axe(container)).toHaveNoViolations();
});

it('card with media has zero a11y violations', async () => {
  const { container } = render(
    <Card>
      <CardMedia src="/img.jpg" alt="Product photo" aspectRatio="16/9" />
      <CardBody>
        <CardTitle>Product</CardTitle>
      </CardBody>
    </Card>,
  );
  expect(await axe(container)).toHaveNoViolations();
});

it('pressable card fires onPress on Enter', async () => {
  const user = userEvent.setup();
  const onPress = vi.fn();
  render(
    <Card isPressable onPress={onPress}>
      <CardBody>
        <CardTitle>Press</CardTitle>
      </CardBody>
    </Card>,
  );
  const card = screen.getByRole('button');
  card.focus();
  await user.keyboard('{Enter}');
  expect(onPress).toHaveBeenCalledOnce();
});
```

---

## 12. Storybook Stories (`card.stories.tsx`)

```tsx
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  CardMedia,
  CardTitle,
  CardDescription,
} from '../src';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Card>;

// ── Default ──────────────────────────────────────────────────────
export const Default: Story = {
  render: () => (
    <Card className="max-w-sm">
      <CardBody>
        <CardTitle>Card title</CardTitle>
        <CardDescription>
          A simple card with a title and description. No media, no header, no footer.
        </CardDescription>
      </CardBody>
    </Card>
  ),
};

// ── All Variants ─────────────────────────────────────────────────
export const Variants: Story = {
  render: () => (
    <div className="grid max-w-2xl grid-cols-2 gap-6">
      {(['elevated', 'outlined', 'filled', 'ghost'] as const).map((variant) => (
        <Card key={variant} variant={variant}>
          <CardBody>
            <CardTitle>{variant.charAt(0).toUpperCase() + variant.slice(1)}</CardTitle>
            <CardDescription>variant="{variant}"</CardDescription>
          </CardBody>
        </Card>
      ))}
    </div>
  ),
};

// ── All Colors ───────────────────────────────────────────────────
export const Colors: Story = {
  render: () => (
    <div className="grid max-w-2xl grid-cols-3 gap-4">
      {(['default', 'primary', 'neutral', 'success', 'warning', 'danger'] as const).map((color) => (
        <Card key={color} color={color} variant="outlined">
          <CardBody>
            <CardTitle>{color}</CardTitle>
            <CardDescription>color="{color}"</CardDescription>
          </CardBody>
        </Card>
      ))}
    </div>
  ),
};

// ── All Sizes ────────────────────────────────────────────────────
export const Sizes: Story = {
  render: () => (
    <div className="flex max-w-sm flex-col gap-6">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Card key={size} size={size}>
          <CardBody>
            <CardTitle>Size: {size}</CardTitle>
            <CardDescription>Padding and typography scale for size="{size}".</CardDescription>
          </CardBody>
        </Card>
      ))}
    </div>
  ),
};

// ── With Media ───────────────────────────────────────────────────
export const WithMedia: Story = {
  render: () => (
    <Card className="max-w-sm" isHoverable>
      <CardMedia
        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600"
        alt="Mountain landscape"
        aspectRatio="16/9"
        isZoomed
      />
      <CardBody>
        <CardTitle>Mountain landscape</CardTitle>
        <CardDescription lineClamp={2}>
          A breathtaking view of snow-capped mountains at golden hour. The light catches every peak
          perfectly.
        </CardDescription>
      </CardBody>
      <CardFooter justify="between">
        <span className="text-content-secondary text-xs">Photography</span>
        <span className="text-primary cursor-pointer text-xs font-medium">View full</span>
      </CardFooter>
    </Card>
  ),
};

// ── Hoverable ────────────────────────────────────────────────────
export const Hoverable: Story = {
  render: () => (
    <div className="flex gap-6">
      <Card className="max-w-xs" isHoverable>
        <CardBody>
          <CardTitle>Hover me</CardTitle>
          <CardDescription>Lifts on hover with shadow upgrade.</CardDescription>
        </CardBody>
      </Card>
      <Card className="max-w-xs" variant="outlined" isHoverable>
        <CardBody>
          <CardTitle>Outlined hover</CardTitle>
          <CardDescription>Adds shadow + stronger border on hover.</CardDescription>
        </CardBody>
      </Card>
    </div>
  ),
};

// ── Pressable ────────────────────────────────────────────────────
export const Pressable: Story = {
  render: () => {
    const [selected, setSelected] = useState<string | null>(null);
    const plans = [
      { id: 'free', title: 'Free', price: '$0/mo', desc: 'For personal projects.' },
      { id: 'pro', title: 'Pro', price: '$12/mo', desc: 'For growing teams.' },
      { id: 'team', title: 'Team', price: '$49/mo', desc: 'For large organizations.' },
    ];
    return (
      <div className="flex max-w-sm flex-col gap-3">
        {plans.map((plan) => (
          <Card
            key={plan.id}
            isPressable
            isHoverable
            onPress={() => setSelected(plan.id)}
            color={selected === plan.id ? 'primary' : 'default'}
            variant={selected === plan.id ? 'outlined' : 'elevated'}
          >
            <CardBody>
              <div className="flex items-center justify-between">
                <CardTitle>{plan.title}</CardTitle>
                <span className="text-primary text-sm font-bold">{plan.price}</span>
              </div>
              <CardDescription>{plan.desc}</CardDescription>
            </CardBody>
          </Card>
        ))}
        {selected && (
          <p className="text-content-secondary text-sm">
            Selected: <strong>{selected}</strong>
          </p>
        )}
      </div>
    );
  },
};

// ── Linkable (full-card link) ─────────────────────────────────────
export const Linkable: Story = {
  render: () => (
    <div className="grid max-w-2xl grid-cols-2 gap-6">
      {[
        { href: '/blog/1', title: 'Getting started with IdeasUI', tag: 'Tutorial', date: 'Jan 12' },
        { href: '/blog/2', title: 'OKLCH color tokens explained', tag: 'Design', date: 'Jan 18' },
        { href: '/blog/3', title: 'Building accessible components', tag: 'A11y', date: 'Jan 24' },
        {
          href: '/blog/4',
          title: 'Tailwind Variants deep dive',
          tag: 'Engineering',
          date: 'Feb 1',
        },
      ].map((post) => (
        <Card key={post.href} isLinkable href={post.href} isHoverable>
          <CardBody>
            <div className="mb-1 flex items-center gap-2">
              <span className="text-primary text-xs font-medium">{post.tag}</span>
              <span className="text-content-tertiary text-xs">·</span>
              <span className="text-content-tertiary text-xs">{post.date}</span>
            </div>
            <CardTitle as="h2">{post.title}</CardTitle>
          </CardBody>
        </Card>
      ))}
    </div>
  ),
};

// ── With Header + Footer ──────────────────────────────────────────
export const WithHeaderFooter: Story = {
  render: () => (
    <Card className="max-w-sm">
      <CardHeader hasDivider>
        <div className="flex-1">
          <CardTitle>Account settings</CardTitle>
          <p className="text-content-secondary mt-0.5 text-xs">Manage your preferences</p>
        </div>
        <span className="text-content-tertiary text-xs">v2.1</span>
      </CardHeader>
      <CardBody>
        <CardDescription>
          Update your profile information, notification preferences, and security settings.
        </CardDescription>
      </CardBody>
      <CardFooter hasDivider justify="end">
        <button className="text-content-secondary hover:bg-surface-muted rounded-md px-3 py-1.5 text-sm">
          Cancel
        </button>
        <button className="bg-primary rounded-md px-3 py-1.5 text-sm font-medium text-white">
          Save changes
        </button>
      </CardFooter>
    </Card>
  ),
};

// ── Product Card ──────────────────────────────────────────────────
export const ProductCard: Story = {
  render: () => (
    <Card className="max-w-xs" isHoverable>
      <CardMedia
        src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
        alt="Premium watch"
        aspectRatio="4/3"
        isZoomed
      />
      <CardBody>
        <div className="flex items-start justify-between gap-2">
          <CardTitle>Premium Watch</CardTitle>
          <span className="text-success bg-success-subtle shrink-0 rounded-full px-2 py-0.5 text-xs font-medium">
            In stock
          </span>
        </div>
        <CardDescription lineClamp={2}>
          Swiss-made automatic movement with sapphire crystal glass and leather strap.
        </CardDescription>
      </CardBody>
      <CardFooter hasDivider justify="between">
        <span className="text-content-primary text-lg font-bold">$299</span>
        <button className="bg-primary rounded-lg px-4 py-1.5 text-sm font-medium text-white">
          Add to cart
        </button>
      </CardFooter>
    </Card>
  ),
};

// ── Profile Card ──────────────────────────────────────────────────
export const ProfileCard: Story = {
  render: () => (
    <Card className="max-w-xs" variant="elevated">
      <CardMedia
        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400"
        alt="Jane Doe profile photo"
        aspectRatio="1/1"
      />
      <CardBody>
        <div className="text-center">
          <CardTitle as="h2">Jane Doe</CardTitle>
          <p className="text-primary mt-0.5 text-sm font-medium">Product Designer</p>
          <CardDescription className="mt-2 text-center">
            Crafting beautiful, accessible interfaces at IdeasUI.
          </CardDescription>
        </div>
      </CardBody>
      <CardFooter justify="center" hasDivider>
        <button className="text-content-secondary border-border-default rounded-lg border px-4 py-1.5 text-sm">
          Follow
        </button>
        <button className="bg-primary rounded-lg px-4 py-1.5 text-sm font-medium text-white">
          Message
        </button>
      </CardFooter>
    </Card>
  ),
};

// ── Glassmorphism ─────────────────────────────────────────────────
export const Glassmorphism: Story = {
  render: () => (
    <div
      className="rounded-2xl p-12"
      style={{
        background: 'linear-gradient(135deg, oklch(0.6 0.2 260), oklch(0.5 0.25 300))',
      }}
    >
      <Card variant="filled" isBlurred className="max-w-sm border border-white/20 bg-white/10">
        <CardBody>
          <CardTitle className="text-white">Frosted glass card</CardTitle>
          <CardDescription className="text-white/70">
            Modern glassmorphism effect using backdrop-filter blur. Works best over colorful or
            image backgrounds.
          </CardDescription>
        </CardBody>
        <CardFooter>
          <button className="rounded-lg border border-white/30 px-4 py-1.5 text-sm font-medium text-white">
            Learn more
          </button>
        </CardFooter>
      </Card>
    </div>
  ),
};

// ── Disabled ──────────────────────────────────────────────────────
export const Disabled: Story = {
  render: () => (
    <div className="flex gap-6">
      <Card className="max-w-xs" isDisabled>
        <CardBody>
          <CardTitle>Static disabled</CardTitle>
          <CardDescription>This card is disabled.</CardDescription>
        </CardBody>
      </Card>
      <Card className="max-w-xs" isPressable isDisabled onPress={() => {}}>
        <CardBody>
          <CardTitle>Pressable disabled</CardTitle>
          <CardDescription>Cannot be pressed.</CardDescription>
        </CardBody>
      </Card>
    </div>
  ),
};

// ── Playground ───────────────────────────────────────────────────
export const Playground: Story = {
  args: {
    variant: 'elevated',
    color: 'default',
    size: 'md',
    radius: 'xl',
    isHoverable: false,
    isPressable: false,
    isDisabled: false,
    isBlurred: false,
  },
  render: (args) => (
    <Card {...args} className="max-w-sm">
      <CardBody>
        <CardTitle>Playground card</CardTitle>
        <CardDescription>Adjust controls to explore variants.</CardDescription>
      </CardBody>
    </Card>
  ),
};
```

---

## 13. Card Composition Patterns

### Blog Post Grid

```tsx
<ul className="m-0 grid list-none grid-cols-3 gap-6 p-0">
  {posts.map((post) => (
    <li key={post.slug}>
      <Card isLinkable href={`/blog/${post.slug}`} isHoverable className="h-full">
        <CardMedia src={post.cover} alt={post.title} aspectRatio="16/9" isZoomed />
        <CardBody>
          <HStack gap="2" align="center">
            <Badge variant="soft" color="primary" size="sm">
              {post.category}
            </Badge>
            <span className="text-content-tertiary text-xs">{post.date}</span>
          </HStack>
          <CardTitle as="h2">{post.title}</CardTitle>
          <CardDescription lineClamp={3}>{post.excerpt}</CardDescription>
        </CardBody>
        <CardFooter>
          <HStack gap="2" align="center">
            <Avatar src={post.author.avatar} name={post.author.name} size="xs" />
            <span className="text-content-secondary text-xs">{post.author.name}</span>
          </HStack>
        </CardFooter>
      </Card>
    </li>
  ))}
</ul>
```

### Pricing Cards

```tsx
<HStack gap="6" align="stretch" justify="center">
  {plans.map((plan) => (
    <Card
      key={plan.id}
      variant={plan.featured ? 'elevated' : 'outlined'}
      color={plan.featured ? 'primary' : 'default'}
      shadow={plan.featured ? 'xl' : 'sm'}
      className="max-w-xs flex-1"
    >
      <CardHeader>
        <VStack gap="1">
          <CardTitle>{plan.name}</CardTitle>
          <p className="text-content-secondary text-xs">{plan.tagline}</p>
        </VStack>
        {plan.featured && (
          <Badge color="primary" variant="solid" size="sm">
            Popular
          </Badge>
        )}
      </CardHeader>
      <CardBody>
        <div className="py-2">
          <span className="text-content-primary text-3xl font-bold">{plan.price}</span>
          <span className="text-content-secondary text-sm">/mo</span>
        </div>
        <VStack as="ul" gap="2" className="m-0 list-none p-0">
          {plan.features.map((f) => (
            <li key={f} className="text-content-secondary flex gap-2 text-sm">
              <span className="text-success">✓</span> {f}
            </li>
          ))}
        </VStack>
      </CardBody>
      <CardFooter>
        <Button variant={plan.featured ? 'solid' : 'outline'} color="primary" className="w-full">
          Get started
        </Button>
      </CardFooter>
    </Card>
  ))}
</HStack>
```

### Stat / KPI Card

```tsx
<Card variant="elevated" size="sm">
  <CardBody>
    <HStack justify="between" align="start">
      <VStack gap="1">
        <p className="text-content-secondary text-xs tracking-wide uppercase">Monthly Revenue</p>
        <p className="text-content-primary text-2xl font-bold">$48,295</p>
        <HStack gap="1" align="center">
          <span className="text-success text-xs font-medium">↑ 12.5%</span>
          <span className="text-content-tertiary text-xs">vs last month</span>
        </HStack>
      </VStack>
      <Box w="10" h="10" radius="lg" surface="muted" display="flex" align="center" justify="center">
        <span className="text-lg">💰</span>
      </Box>
    </HStack>
  </CardBody>
</Card>
```

---

## 14. Definition of Done Checklist

- [ ] Package created at `packages/components/card/`
- [ ] Recipe created at `packages/core/theme/src/recipes/card/card.ts`
- [ ] Standalone BEM CSS created at `packages/core/theme/src/recipes/card/card.css`
- [ ] `index.ts` barrel exports all 7 components and all public types
- [ ] Exported through `@ideasui/react` master barrel
- [ ] All 4 variants (`elevated`, `outlined`, `filled`, `ghost`) implemented and verified
- [ ] All 6 color tints implemented and verified
- [ ] All 3 sizes (`sm`, `md`, `lg`) — padding and typography scale verified
- [ ] All 6 radius values implemented and verified
- [ ] All 5 shadow values implemented and verified
- [ ] `isHoverable` — `translateY(-2px)` + shadow upgrade on hover verified
- [ ] `isPressable` — `role="button"`, `tabIndex`, `Enter`/`Space` keyboard activation verified
- [ ] `isLinkable` — renders `<a href>`, `rel` merging, `aria-disabled` + `tabIndex={-1}` when disabled
- [ ] `isHoverable` + `isPressable` coexistence verified
- [ ] `isHoverable` + `isLinkable` coexistence verified
- [ ] `isDisabled` — `opacity-50 pointer-events-none aria-disabled="true"` on all three root modes
- [ ] `isBlurred` — `backdrop-filter: blur(12px)` applied; documented that consumer sets semi-transparent bg
- [ ] `CardMedia` renders native `<img>` when `src` provided
- [ ] `CardMedia renderMedia` render prop passes `CardMediaRenderProps` correctly
- [ ] `CardMedia isZoomed` — `scale(1.1)` on `.group/card:hover` — requires `isHoverable` on parent
- [ ] `CardMedia aspectRatio` — all standard ratios + arbitrary string verified
- [ ] `CardMedia alt` — required prop enforced by TypeScript
- [ ] `CardTitle as` — all heading levels `h1`–`h6` render correctly
- [ ] `CardDescription lineClamp` — 1–6 line clamp values verified
- [ ] `CardHeader hasDivider` — `border-bottom` applied
- [ ] `CardFooter hasDivider` — `border-top` applied
- [ ] `CardFooter justify` — all 4 values (`start`, `center`, `end`, `between`) verified
- [ ] `CardContext` propagates `size`, `variant`, `color`, `isDisabled`, `isPressable`, `isHoverable`
- [ ] Sub-components throw when used outside `Card` (throwing hook)
- [ ] `CardMedia` uses nullable hook — degrades gracefully outside `Card`
- [ ] `group/card` class on root enables `group-hover/card:` utilities on `CardMedia`
- [ ] `rel="noopener noreferrer"` auto-merged when `isLinkable` + `target="_blank"`
- [ ] `displayName` set on all 7 sub-components
- [ ] `data-slot` rendered on all 7 slots
- [ ] All semantic OKLCH tokens used — no hardcoded colors or `dark:` prefixes
- [ ] `prefers-reduced-motion` suppresses hover lift, press scale, and media zoom
- [ ] `vitest-axe` passes with 0 violations (static, pressable, linkable, disabled, with media)
- [ ] Keyboard: pressable card activates on `Enter` and `Space`
- [ ] Storybook stories created (`Default`, `Variants`, `Colors`, `Sizes`, `WithMedia`, `Hoverable`, `Pressable`, `Linkable`, `WithHeaderFooter`, `ProductCard`, `ProfileCard`, `Glassmorphism`, `Disabled`, `Playground`)
- [ ] Composition patterns documented (Blog Post Grid, Pricing Cards, Stat/KPI Card)
- [ ] Documentation page created at `apps/docs/content/react/components/(layout)/card.mdx`
- [ ] Monorepo `pnpm typecheck` and `pnpm lint` pass cleanly
