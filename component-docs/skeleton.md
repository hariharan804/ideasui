# Skeleton Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `Skeleton` + `SkeletonText` + `SkeletonAvatar` + `SkeletonButton` (Compound)
- **Package:** `@ideasui/skeleton`
- **Directory:** `packages/components/skeleton/`
- **Primary Exports:** `Skeleton`, `SkeletonText`, `SkeletonAvatar`, `SkeletonButton`
- **Category:** Feedback / Loading
- **Recipe Location:** `packages/core/theme/src/recipes/skeleton/skeleton.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/skeleton/skeleton.css`

### Purpose

`Skeleton` is a loading placeholder component that communicates to users that content is being fetched. It renders animated shimmer placeholders that mirror the shape and layout of the real content — reducing perceived load time and preventing layout shift when data arrives.

Key Features:

- `Skeleton` — base primitive: any shape, any size, shimmer or pulse animation
- `SkeletonText` — multi-line text block placeholder with configurable line count and widths
- `SkeletonAvatar` — circular or rounded avatar placeholder with optional label line
- `SkeletonButton` — button-shaped placeholder
- Two animation modes: `shimmer` (moving gradient) and `pulse` (opacity fade)
- `isLoaded` prop — when `true`, fades out the skeleton and renders `children` instead
- `speed` — animation speed (`slow`, `normal`, `fast`)
- `radius` — shape control (`none`, `sm`, `md`, `lg`, `xl`, `2xl`, `full`)
- `color` — skeleton base color (`default`, `primary`, `neutral`)
- Fully respects `prefers-reduced-motion` — animation disabled, static placeholder shown
- `aria-busy` + `aria-label` on container for screen reader announcements
- `data-slot` attributes for CSS targeting
- Zero-violation `vitest-axe` accessibility testing

### Design Philosophy

- **Shape mirrors content** — skeleton shapes must match the real content layout exactly. A card skeleton should have the same dimensions as the real card.
- **Shimmer over pulse** — shimmer (moving gradient) is the default because it communicates directionality and feels more alive than a static pulse. Pulse is available for simpler use cases.
- **`isLoaded` transition** — when content arrives, the skeleton fades out and children fade in via a crossfade. This prevents jarring layout shifts.
- **No fake content** — skeletons never render placeholder text like "Loading…" inside the shape. The `aria-label` on the container handles screen reader announcements.
- **Reduced motion** — when `prefers-reduced-motion: reduce` is active, the shimmer/pulse animation is disabled. The skeleton remains visible as a static placeholder until `isLoaded=true`.

---

## 2. Package Architecture & Directory Map

```
packages/components/skeleton/
├── src/
│   ├── skeleton.tsx          ← Skeleton base primitive
│   ├── skeleton-text.tsx     ← SkeletonText compound
│   ├── skeleton-avatar.tsx   ← SkeletonAvatar compound
│   ├── skeleton-button.tsx   ← SkeletonButton compound
│   ├── skeleton.types.ts     ← Full TypeScript interfaces with JSDoc
│   └── index.ts              ← Barrel export
├── __tests__/
│   └── skeleton.test.tsx
├── stories/
│   └── skeleton.stories.tsx
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/
└── skeleton.ts

packages/core/styles/src/components/
└── skeleton.css
```

### Dependency Flow

```
@ideasui/skeleton → @ideasui/theme, @ideasui/utils
@ideasui/react   → @ideasui/skeleton (re-export in master barrel)
```

---

## 3. Component Architecture

`Skeleton` is the base primitive — a single styled `<div>` with animation. The compound variants (`SkeletonText`, `SkeletonAvatar`, `SkeletonButton`) are pre-composed layouts built from multiple `Skeleton` instances. No context is needed — each compound is self-contained.

### Slot Map

| Sub-Component           | `data-slot`              | Default Element | Notes                               |
| ----------------------- | ------------------------ | --------------- | ----------------------------------- |
| `Skeleton`              | `skeleton`               | `<div>`         | Base shape placeholder              |
| `SkeletonText`          | `skeleton-text`          | `<div>`         | Wrapper for line group              |
| `SkeletonText` line     | `skeleton-text-line`     | `<div>`         | Each individual line                |
| `SkeletonAvatar`        | `skeleton-avatar`        | `<div>`         | Wrapper for circle + optional label |
| `SkeletonAvatar` circle | `skeleton-avatar-circle` | `<div>`         | The circular placeholder            |
| `SkeletonAvatar` label  | `skeleton-avatar-label`  | `<div>`         | Optional name line below circle     |
| `SkeletonButton`        | `skeleton-button`        | `<div>`         | Button-shaped placeholder           |

### Anatomy

```
Skeleton (single shape)

SkeletonText
├── line 1 (full width)
├── line 2 (full width)
└── line 3 (shorter — last line)

SkeletonAvatar
├── circle
└── label (optional)

SkeletonButton
└── (single pill/rounded shape)
```

### `isLoaded` Transition Pattern

```
isLoaded=false → skeleton visible, children hidden (display:none or opacity:0)
isLoaded=true  → skeleton fades out (opacity: 0 → removed), children fade in
```

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { Skeleton, SkeletonText, SkeletonAvatar, SkeletonButton } from '@ideasui/react';

// ── Base Skeleton ─────────────────────────────────────────────────
// Fixed size
<Skeleton w="48" h="6" radius="md" />

// Full width, fixed height
<Skeleton w="full" h="48" radius="xl" />

// Circle
<Skeleton w="12" h="12" radius="full" />

// With isLoaded — crossfade to real content
<Skeleton w="48" h="6" radius="md" isLoaded={isLoaded}>
  <span>Real content</span>
</Skeleton>

// Animation modes
<Skeleton w="full" h="4" animation="shimmer" />
<Skeleton w="full" h="4" animation="pulse" />
<Skeleton w="full" h="4" animation="none" />

// Speed
<Skeleton w="full" h="4" speed="slow" />
<Skeleton w="full" h="4" speed="normal" />
<Skeleton w="full" h="4" speed="fast" />

// Color
<Skeleton w="full" h="4" color="default" />
<Skeleton w="full" h="4" color="primary" />
<Skeleton w="full" h="4" color="neutral" />

// ── SkeletonText ──────────────────────────────────────────────────
// Default — 3 lines
<SkeletonText />

// Custom line count
<SkeletonText lines={5} />

// Custom last line width
<SkeletonText lines={4} lastLineWidth="40%" />

// With isLoaded
<SkeletonText lines={3} isLoaded={isLoaded}>
  <p>Real paragraph text that replaces the skeleton.</p>
</SkeletonText>

// ── SkeletonAvatar ────────────────────────────────────────────────
// Sizes
<SkeletonAvatar size="sm" />
<SkeletonAvatar size="md" />
<SkeletonAvatar size="lg" />
<SkeletonAvatar size="xl" />

// With label line
<SkeletonAvatar size="md" hasLabel />

// With isLoaded
<SkeletonAvatar size="md" isLoaded={isLoaded}>
  <Avatar src="/user.jpg" name="Jane Doe" size="md" />
</SkeletonAvatar>

// ── SkeletonButton ────────────────────────────────────────────────
<SkeletonButton size="sm" />
<SkeletonButton size="md" />
<SkeletonButton size="lg" />
<SkeletonButton width="full" />

// With isLoaded
<SkeletonButton size="md" isLoaded={isLoaded}>
  <Button color="primary">Submit</Button>
</SkeletonButton>
```

### TypeScript Definition (`skeleton.types.ts`)

```tsx
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

export type SkeletonAnimation = 'shimmer' | 'pulse' | 'none';
export type SkeletonSpeed = 'slow' | 'normal' | 'fast';
export type SkeletonColor = 'default' | 'primary' | 'neutral';
export type SkeletonRadius = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';

export type SkeletonAvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type SkeletonButtonSize = 'sm' | 'md' | 'lg';
export type SkeletonButtonWidth = 'auto' | 'full';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Width — maps to Tailwind w-{value} or 'full' / 'screen' / etc.
   * @default 'full'
   */
  readonly w?: string;

  /**
   * Height — maps to Tailwind h-{value}.
   * @default '4'
   */
  readonly h?: string;

  /**
   * Border radius of the skeleton shape.
   * @default 'md'
   */
  readonly radius?: SkeletonRadius;

  /**
   * Animation style.
   * @default 'shimmer'
   */
  readonly animation?: SkeletonAnimation;

  /**
   * Animation speed.
   * @default 'normal'
   */
  readonly speed?: SkeletonSpeed;

  /**
   * Base color of the skeleton.
   * @default 'default'
   */
  readonly color?: SkeletonColor;

  /**
   * When `true`, hides the skeleton and renders `children` with a fade-in.
   * @default false
   */
  readonly isLoaded?: boolean;

  readonly className?: string;
  readonly style?: CSSProperties;
  readonly children?: ReactNode;
}

export interface SkeletonTextProps extends Omit<SkeletonProps, 'w' | 'h' | 'radius'> {
  /**
   * Number of text lines to render.
   * @default 3
   */
  readonly lines?: number;

  /**
   * Width of the last line — shorter last line looks more natural.
   * Accepts any CSS width value.
   * @default '60%'
   */
  readonly lastLineWidth?: string;

  /**
   * Gap between lines.
   * @default '2' (0.5rem)
   */
  readonly gap?: string;
}

export interface SkeletonAvatarProps extends Omit<SkeletonProps, 'w' | 'h' | 'radius'> {
  /**
   * Avatar size — controls circle dimensions.
   * @default 'md'
   */
  readonly size?: SkeletonAvatarSize;

  /**
   * When `true`, renders a short label line below the circle.
   * @default false
   */
  readonly hasLabel?: boolean;
}

export interface SkeletonButtonProps extends Omit<SkeletonProps, 'w' | 'h' | 'radius'> {
  /**
   * Button size — controls height.
   * @default 'md'
   */
  readonly size?: SkeletonButtonSize;

  /**
   * Width of the button skeleton.
   * @default 'auto' (uses size-based width)
   */
  readonly width?: SkeletonButtonWidth | string;
}
```

---

## 5. Design Tokens & Recipe (`packages/core/theme/src/recipes/skeleton/skeleton.ts`)

```tsx
import { tv, type VariantProps } from 'tailwind-variants';

export const skeleton = tv({
  base: ['relative overflow-hidden', 'bg-surface-muted', 'before:absolute before:inset-0'],

  variants: {
    radius: {
      none: 'rounded-none',
      sm: 'rounded-sm',
      md: 'rounded-md',
      lg: 'rounded-lg',
      xl: 'rounded-xl',
      '2xl': 'rounded-2xl',
      full: 'rounded-full',
    },

    animation: {
      shimmer: [
        'before:bg-gradient-to-r',
        'before:from-transparent before:via-white/20 before:to-transparent',
        'before:-translate-x-full',
        'before:animate-shimmer',
      ],
      pulse: 'animate-pulse',
      none: '',
    },

    speed: {
      slow: 'before:[animation-duration:2.5s]',
      normal: 'before:[animation-duration:1.5s]',
      fast: 'before:[animation-duration:0.8s]',
    },

    color: {
      default: 'bg-surface-muted',
      primary: 'bg-primary-subtle',
      neutral: 'bg-neutral-subtle',
    },

    isLoaded: {
      true: 'opacity-0 pointer-events-none',
      false: 'opacity-100',
    },
  },

  defaultVariants: {
    radius: 'md',
    animation: 'shimmer',
    speed: 'normal',
    color: 'default',
    isLoaded: false,
  },
});

export type SkeletonVariants = VariantProps<typeof skeleton>;
export type SkeletonReturnType = ReturnType<typeof skeleton>;
```

> **Shimmer keyframe** — registered in `@ideasui/styles` global CSS:
>
> ```css
> @keyframes shimmer {
>   100% {
>     transform: translateX(100%);
>   }
> }
> .animate-shimmer {
>   animation: shimmer 1.5s infinite;
> }
> ```
>
> The `speed` variant overrides `animation-duration` via an arbitrary Tailwind value on the `::before` pseudo-element.

---

## 6. Component Implementation

### Skeleton (`skeleton.tsx`)

```tsx
'use client';

import type { SkeletonProps } from './skeleton.types';
import type { CSSProperties, JSX } from 'react';

import { forwardRef } from 'react';
import { skeleton as skeletonRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

function sp(prefix: string, value: string | undefined): string {
  if (!value) return '';
  return `${prefix}-${value}`;
}

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  (
    {
      w = 'full',
      h = '4',
      radius = 'md',
      animation = 'shimmer',
      speed = 'normal',
      color = 'default',
      isLoaded = false,
      className,
      style,
      children,
      ...properties
    },
    reference,
  ): JSX.Element => {
    const recipeClass = skeletonRecipe({ radius, animation, speed, color, isLoaded });

    const sizeClasses = cn(sp('w', w), sp('h', h));

    if (isLoaded && children) {
      return (
        <div
          ref={reference}
          className={cn('animate-fade-in', className)}
          data-slot="skeleton"
          data-loaded="true"
          style={style}
          {...properties}
        >
          {children}
        </div>
      );
    }

    return (
      <div
        ref={reference}
        className={cn(recipeClass, sizeClasses, className)}
        data-slot="skeleton"
        data-loaded={isLoaded || undefined}
        aria-hidden="true"
        style={style}
        {...properties}
      />
    );
  },
);

Skeleton.displayName = 'IdeasUI.Skeleton';
```

### SkeletonText (`skeleton-text.tsx`)

```tsx
'use client';

import type { SkeletonTextProps } from './skeleton.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';
import { Skeleton } from './skeleton';

export const SkeletonText = forwardRef<HTMLDivElement, SkeletonTextProps>(
  (
    {
      lines = 3,
      lastLineWidth = '60%',
      gap = '2',
      animation = 'shimmer',
      speed = 'normal',
      color = 'default',
      isLoaded = false,
      className,
      children,
      ...properties
    },
    reference,
  ): JSX.Element => {
    if (isLoaded && children) {
      return (
        <div
          ref={reference}
          className={cn('animate-fade-in', className)}
          data-slot="skeleton-text"
          data-loaded="true"
          {...properties}
        >
          {children}
        </div>
      );
    }

    return (
      <div
        ref={reference}
        className={cn(`flex flex-col gap-${gap}`, className)}
        data-slot="skeleton-text"
        aria-hidden="true"
        {...properties}
      >
        {Array.from({ length: lines }, (_, i) => (
          <Skeleton
            key={i}
            w={i === lines - 1 ? undefined : 'full'}
            h="4"
            radius="md"
            animation={animation}
            speed={speed}
            color={color}
            data-slot="skeleton-text-line"
            style={i === lines - 1 ? { width: lastLineWidth } : undefined}
          />
        ))}
      </div>
    );
  },
);

SkeletonText.displayName = 'IdeasUI.SkeletonText';
```

### SkeletonAvatar (`skeleton-avatar.tsx`)

```tsx
'use client';

import type { SkeletonAvatarProps } from './skeleton.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';
import { Skeleton } from './skeleton';

const avatarSizeMap: Record<string, { circle: string; label: string }> = {
  xs: { circle: '6', label: '16' },
  sm: { circle: '8', label: '20' },
  md: { circle: '10', label: '24' },
  lg: { circle: '12', label: '28' },
  xl: { circle: '16', label: '32' },
};

export const SkeletonAvatar = forwardRef<HTMLDivElement, SkeletonAvatarProps>(
  (
    {
      size = 'md',
      hasLabel = false,
      animation = 'shimmer',
      speed = 'normal',
      color = 'default',
      isLoaded = false,
      className,
      children,
      ...properties
    },
    reference,
  ): JSX.Element => {
    const { circle, label } = avatarSizeMap[size] ?? avatarSizeMap.md;

    if (isLoaded && children) {
      return (
        <div
          ref={reference}
          className={cn('animate-fade-in', className)}
          data-slot="skeleton-avatar"
          data-loaded="true"
          {...properties}
        >
          {children}
        </div>
      );
    }

    return (
      <div
        ref={reference}
        className={cn('flex flex-col items-center gap-2', className)}
        data-slot="skeleton-avatar"
        aria-hidden="true"
        {...properties}
      >
        <Skeleton
          w={circle}
          h={circle}
          radius="full"
          animation={animation}
          speed={speed}
          color={color}
          data-slot="skeleton-avatar-circle"
        />
        {hasLabel && (
          <Skeleton
            w={label}
            h="3"
            radius="md"
            animation={animation}
            speed={speed}
            color={color}
            data-slot="skeleton-avatar-label"
          />
        )}
      </div>
    );
  },
);

SkeletonAvatar.displayName = 'IdeasUI.SkeletonAvatar';
```

### SkeletonButton (`skeleton-button.tsx`)

```tsx
'use client';

import type { SkeletonButtonProps } from './skeleton.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';
import { Skeleton } from './skeleton';

const buttonSizeMap: Record<string, { h: string; w: string }> = {
  sm: { h: '8', w: '20' },
  md: { h: '9', w: '24' },
  lg: { h: '11', w: '28' },
};

export const SkeletonButton = forwardRef<HTMLDivElement, SkeletonButtonProps>(
  (
    {
      size = 'md',
      width = 'auto',
      animation = 'shimmer',
      speed = 'normal',
      color = 'default',
      isLoaded = false,
      className,
      children,
      ...properties
    },
    reference,
  ): JSX.Element => {
    const { h, w } = buttonSizeMap[size] ?? buttonSizeMap.md;
    const resolvedW = width === 'full' ? 'full' : width === 'auto' ? w : width;

    if (isLoaded && children) {
      return (
        <div
          ref={reference}
          className={cn('animate-fade-in', className)}
          data-slot="skeleton-button"
          data-loaded="true"
          {...properties}
        >
          {children}
        </div>
      );
    }

    return (
      <Skeleton
        ref={reference}
        w={resolvedW}
        h={h}
        radius="lg"
        animation={animation}
        speed={speed}
        color={color}
        className={className}
        data-slot="skeleton-button"
        aria-hidden="true"
        {...properties}
      />
    );
  },
);

SkeletonButton.displayName = 'IdeasUI.SkeletonButton';
```

### Barrel Export (`index.ts`)

```tsx
export { Skeleton } from './skeleton';
export { SkeletonText } from './skeleton-text';
export { SkeletonAvatar } from './skeleton-avatar';
export { SkeletonButton } from './skeleton-button';

export type {
  SkeletonProps,
  SkeletonTextProps,
  SkeletonAvatarProps,
  SkeletonButtonProps,
  SkeletonAnimation,
  SkeletonSpeed,
  SkeletonColor,
  SkeletonRadius,
  SkeletonAvatarSize,
  SkeletonButtonSize,
  SkeletonButtonWidth,
} from './skeleton.types';
```

---

## 7. Standalone BEM CSS Specification (`packages/core/theme/src/recipes/skeleton/skeleton.css`)

```css
/* ─── Shimmer keyframe ────────────────────────────────────────── */
@keyframes ideasui-shimmer {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

@keyframes ideasui-pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.4;
  }
}

@keyframes ideasui-fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* ─── Skeleton base ───────────────────────────────────────────── */
.ideasui-skeleton {
  position: relative;
  overflow: hidden;
  background-color: oklch(var(---ideasui-color-surface-muted));
}

/* ─── Shimmer overlay ─────────────────────────────────────────── */
.ideasui-skeleton--shimmer::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    transparent 0%,
    oklch(var(---ideasui-color-surface-overlay) / 0.4) 50%,
    transparent 100%
  );
  transform: translateX(-100%);
  animation: ideasui-shimmer 1.5s infinite;
}

/* ─── Pulse animation ─────────────────────────────────────────── */
.ideasui-skeleton--pulse {
  animation: ideasui-pulse 2s ease-in-out infinite;
}

/* ─── Speed variants ──────────────────────────────────────────── */
.ideasui-skeleton--slow::before,
.ideasui-skeleton--slow {
  animation-duration: 2.5s;
}
.ideasui-skeleton--normal::before,
.ideasui-skeleton--normal {
  animation-duration: 1.5s;
}
.ideasui-skeleton--fast::before,
.ideasui-skeleton--fast {
  animation-duration: 0.8s;
}

/* ─── Color variants ──────────────────────────────────────────── */
.ideasui-skeleton--default {
  background-color: oklch(var(---ideasui-color-surface-muted));
}
.ideasui-skeleton--primary {
  background-color: oklch(var(---ideasui-color-primary-subtle));
}
.ideasui-skeleton--neutral {
  background-color: oklch(var(---ideasui-color-neutral-subtle));
}

/* ─── Radius ──────────────────────────────────────────────────── */
.ideasui-skeleton--radius-none {
  border-radius: 0;
}
.ideasui-skeleton--radius-sm {
  border-radius: var(--ideasui-radius-sm);
}
.ideasui-skeleton--radius-md {
  border-radius: var(--ideasui-radius-md);
}
.ideasui-skeleton--radius-lg {
  border-radius: var(--ideasui-radius-lg);
}
.ideasui-skeleton--radius-xl {
  border-radius: var(--ideasui-radius-xl);
}
.ideasui-skeleton--radius-2xl {
  border-radius: var(--ideasui-radius-2xl);
}
.ideasui-skeleton--radius-full {
  border-radius: 9999px;
}

/* ─── Loaded state ────────────────────────────────────────────── */
.ideasui-skeleton--loaded {
  opacity: 0;
  pointer-events: none;
}

/* ─── Fade-in for loaded children ────────────────────────────── */
.ideasui-skeleton-loaded-content {
  animation: ideasui-fade-in 300ms ease-out forwards;
}

/* ─── SkeletonText wrapper ────────────────────────────────────── */
.ideasui-skeleton-text {
  display: flex;
  flex-direction: column;
}

/* ─── SkeletonAvatar wrapper ──────────────────────────────────── */
.ideasui-skeleton-avatar {
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* ─── Avatar sizes ────────────────────────────────────────────── */
.ideasui-skeleton-avatar--xs .ideasui-skeleton-avatar__circle {
  width: 1.5rem;
  height: 1.5rem;
}
.ideasui-skeleton-avatar--sm .ideasui-skeleton-avatar__circle {
  width: 2rem;
  height: 2rem;
}
.ideasui-skeleton-avatar--md .ideasui-skeleton-avatar__circle {
  width: 2.5rem;
  height: 2.5rem;
}
.ideasui-skeleton-avatar--lg .ideasui-skeleton-avatar__circle {
  width: 3rem;
  height: 3rem;
}
.ideasui-skeleton-avatar--xl .ideasui-skeleton-avatar__circle {
  width: 4rem;
  height: 4rem;
}

/* ─── Button sizes ────────────────────────────────────────────── */
.ideasui-skeleton-button--sm {
  height: 2rem;
  width: 5rem;
}
.ideasui-skeleton-button--md {
  height: 2.25rem;
  width: 6rem;
}
.ideasui-skeleton-button--lg {
  height: 2.75rem;
  width: 7rem;
}
.ideasui-skeleton-button--full {
  width: 100%;
}

/* ─── prefers-reduced-motion ──────────────────────────────────── */
@media (prefers-reduced-motion: reduce) {
  .ideasui-skeleton--shimmer::before {
    animation: none;
    background: none;
  }
  .ideasui-skeleton--pulse {
    animation: none;
  }
  .ideasui-skeleton-loaded-content {
    animation: none;
    opacity: 1;
  }
}
```

---

## 8. All Variants Reference

### Animation Modes

| `animation`         | Effect                           | Use case                               |
| ------------------- | -------------------------------- | -------------------------------------- |
| `shimmer` (default) | Moving gradient sweep left→right | Standard — communicates directionality |
| `pulse`             | Opacity fade in/out              | Simpler layouts, reduced visual noise  |
| `none`              | Static placeholder               | When animation is explicitly unwanted  |

### Speed

| `speed`            | Duration | Use case                           |
| ------------------ | -------- | ---------------------------------- |
| `slow`             | 2.5s     | Long-running fetches, less urgency |
| `normal` (default) | 1.5s     | Standard loading states            |
| `fast`             | 0.8s     | Quick fetches, snappy feel         |

### Color

| `color`             | Token            | Use case                         |
| ------------------- | ---------------- | -------------------------------- |
| `default` (default) | `surface-muted`  | Standard on white/light surfaces |
| `primary`           | `primary-subtle` | On primary-tinted backgrounds    |
| `neutral`           | `neutral-subtle` | On neutral/dark surfaces         |

### Radius

| `radius`       | Value                  | Use case                              |
| -------------- | ---------------------- | ------------------------------------- |
| `none`         | `0`                    | Table cells, sharp-edged placeholders |
| `sm`           | `--ideasui-radius-sm`  | Input fields                          |
| `md` (default) | `--ideasui-radius-md`  | Text lines, general shapes            |
| `lg`           | `--ideasui-radius-lg`  | Cards, panels                         |
| `xl`           | `--ideasui-radius-xl`  | Large card placeholders               |
| `2xl`          | `--ideasui-radius-2xl` | Hero sections                         |
| `full`         | `9999px`               | Avatars, circular icons               |

### SkeletonAvatar Sizes

| `size`         | Circle  | Label width |
| -------------- | ------- | ----------- |
| `xs`           | 24×24px | 64px        |
| `sm`           | 32×32px | 80px        |
| `md` (default) | 40×40px | 96px        |
| `lg`           | 48×48px | 112px       |
| `xl`           | 64×64px | 128px       |

### SkeletonButton Sizes

| `size`         | Height | Default width |
| -------------- | ------ | ------------- |
| `sm`           | 32px   | 80px          |
| `md` (default) | 36px   | 96px          |
| `lg`           | 44px   | 112px         |

---

## 9. Behavior Rules

| Behavior                        | Rule                                                                                                                               |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `isLoaded=false`                | Skeleton renders with animation; `aria-hidden="true"`                                                                              |
| `isLoaded=true` + `children`    | Skeleton unmounts; children render with `animate-fade-in`                                                                          |
| `isLoaded=true` + no `children` | Skeleton fades to `opacity: 0` — nothing replaces it                                                                               |
| `aria-hidden`                   | Always `"true"` on skeleton shapes — screen readers must not announce placeholder shapes                                           |
| Loading region announcement     | Wrap skeleton groups in a container with `aria-busy="true"` and `aria-label="Loading..."`. Remove `aria-busy` when `isLoaded=true` |
| `SkeletonText` last line        | Always shorter than full width (`lastLineWidth` default `60%`) — mirrors natural paragraph endings                                 |
| `SkeletonText` lines            | Each line is a separate `Skeleton` instance — allows independent width control                                                     |
| `SkeletonAvatar hasLabel`       | Renders a short line below the circle — mirrors avatar + name layout                                                               |
| `SkeletonButton width="full"`   | `w-full` — use for full-width CTA buttons                                                                                          |
| Shimmer direction               | Always left-to-right — matches natural reading direction                                                                           |
| `prefers-reduced-motion`        | Shimmer and pulse animations disabled; static placeholder shown; fade-in on `isLoaded` also disabled                               |
| `speed` on `pulse`              | `animation-duration` applied to the root element                                                                                   |
| `speed` on `shimmer`            | `animation-duration` applied to the `::before` pseudo-element                                                                      |
| `color`                         | Changes the base background color — shimmer overlay is always semi-transparent white                                               |
| `displayName`                   | `IdeasUI.Skeleton`, `IdeasUI.SkeletonText`, `IdeasUI.SkeletonAvatar`, `IdeasUI.SkeletonButton`                                     |
| `data-slot`                     | On every element as documented in slot map                                                                                         |

---

## 10. Accessibility Requirements (WCAG 2.1 AA)

- **`aria-hidden="true"`** on all skeleton shapes — placeholder shapes carry no semantic meaning and must not be announced by screen readers.
- **`aria-busy` container pattern** — wrap skeleton groups in a container with `aria-busy="true"` and `aria-label` describing what is loading. When `isLoaded=true`, set `aria-busy="false"`. This is the correct pattern for announcing loading states:

```tsx
<div aria-busy={!isLoaded} aria-label={!isLoaded ? 'Loading user profile' : undefined}>
  {!isLoaded ? (
    <SkeletonAvatar size="md" hasLabel />
  ) : (
    <Avatar src={user.avatar} name={user.name} />
  )}
</div>
```

- **`aria-live` for dynamic updates** — for content that updates after initial load (e.g. infinite scroll), use `aria-live="polite"` on the container so screen readers announce new content without interrupting the user.
- **No placeholder text inside shapes** — never render "Loading…" text inside a skeleton shape. The `aria-label` on the container handles announcements.
- **`isLoaded` children** — when `isLoaded=true` and children are rendered, the children must be fully accessible (correct heading levels, alt text on images, etc.).
- **`prefers-reduced-motion`** — shimmer and pulse animations are fully disabled. The static placeholder remains visible until `isLoaded=true`. The fade-in transition on loaded children is also disabled — content appears instantly.
- **Contrast** — skeleton base colors use `surface-muted` and `-subtle` tokens which maintain sufficient contrast against page backgrounds in both light and dark modes.
- **Focus management** — skeletons are not focusable (`aria-hidden`). When `isLoaded=true` and interactive content appears, focus management is the consumer's responsibility (e.g. move focus to the first interactive element if the skeleton replaced a focused region).

```tsx
import { render } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Skeleton, SkeletonText, SkeletonAvatar, SkeletonButton } from '../src';

it('Skeleton has zero a11y violations', async () => {
  const { container } = render(
    <div aria-busy="true" aria-label="Loading content">
      <Skeleton w="full" h="6" />
    </div>,
  );
  expect(await axe(container)).toHaveNoViolations();
});

it('SkeletonText has zero a11y violations', async () => {
  const { container } = render(
    <div aria-busy="true" aria-label="Loading article">
      <SkeletonText lines={4} />
    </div>,
  );
  expect(await axe(container)).toHaveNoViolations();
});

it('SkeletonAvatar has zero a11y violations', async () => {
  const { container } = render(
    <div aria-busy="true" aria-label="Loading profile">
      <SkeletonAvatar size="md" hasLabel />
    </div>,
  );
  expect(await axe(container)).toHaveNoViolations();
});

it('loaded Skeleton renders children with zero a11y violations', async () => {
  const { container } = render(
    <Skeleton w="48" h="6" isLoaded>
      <span>Real content</span>
    </Skeleton>,
  );
  expect(await axe(container)).toHaveNoViolations();
});
```

---

## 11. Storybook Stories (`skeleton.stories.tsx`)

```tsx
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, useEffect } from 'react';
import { Skeleton, SkeletonText, SkeletonAvatar, SkeletonButton } from '../src';

const meta: Meta<typeof Skeleton> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Skeleton>;

// ── Default ──────────────────────────────────────────────────────
export const Default: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-3">
      <Skeleton w="full" h="6" radius="md" />
      <Skeleton w="full" h="4" radius="md" />
      <Skeleton w="3/4" h="4" radius="md" />
    </div>
  ),
};

// ── Animation Modes ───────────────────────────────────────────────
export const AnimationModes: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-8">
      {(['shimmer', 'pulse', 'none'] as const).map((animation) => (
        <div key={animation}>
          <p className="text-content-secondary mb-2 text-xs">animation="{animation}"</p>
          <div className="flex flex-col gap-2">
            <Skeleton w="full" h="4" animation={animation} />
            <Skeleton w="full" h="4" animation={animation} />
            <Skeleton w="3/4" h="4" animation={animation} />
          </div>
        </div>
      ))}
    </div>
  ),
};

// ── Speed ─────────────────────────────────────────────────────────
export const Speed: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-6">
      {(['slow', 'normal', 'fast'] as const).map((speed) => (
        <div key={speed}>
          <p className="text-content-secondary mb-2 text-xs">speed="{speed}"</p>
          <Skeleton w="full" h="5" speed={speed} />
        </div>
      ))}
    </div>
  ),
};

// ── SkeletonText ──────────────────────────────────────────────────
export const TextVariants: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-8">
      <div>
        <p className="text-content-secondary mb-2 text-xs">lines=3 (default)</p>
        <SkeletonText />
      </div>
      <div>
        <p className="text-content-secondary mb-2 text-xs">lines=5</p>
        <SkeletonText lines={5} />
      </div>
      <div>
        <p className="text-content-secondary mb-2 text-xs">lastLineWidth="30%"</p>
        <SkeletonText lines={4} lastLineWidth="30%" />
      </div>
    </div>
  ),
};

// ── SkeletonAvatar ────────────────────────────────────────────────
export const AvatarVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <div>
        <p className="text-content-secondary mb-3 text-xs">All sizes</p>
        <div className="flex items-end gap-6">
          {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
            <SkeletonAvatar key={size} size={size} />
          ))}
        </div>
      </div>
      <div>
        <p className="text-content-secondary mb-3 text-xs">With label</p>
        <div className="flex items-end gap-6">
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <SkeletonAvatar key={size} size={size} hasLabel />
          ))}
        </div>
      </div>
    </div>
  ),
};

// ── SkeletonButton ────────────────────────────────────────────────
export const ButtonVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <SkeletonButton key={size} size={size} />
        ))}
      </div>
      <SkeletonButton size="md" width="full" />
    </div>
  ),
};

// ── isLoaded Transition ───────────────────────────────────────────
export const IsLoadedTransition: Story = {
  render: () => {
    const [isLoaded, setIsLoaded] = useState(false);
    useEffect(() => {
      const t = setTimeout(() => setIsLoaded(true), 2000);
      return () => clearTimeout(t);
    }, []);
    return (
      <div className="flex w-72 flex-col gap-4">
        <button
          className="text-primary w-fit text-xs underline"
          onClick={() => setIsLoaded((v) => !v)}
        >
          Toggle loaded ({isLoaded ? 'loaded' : 'loading'})
        </button>
        <div
          aria-busy={!isLoaded}
          aria-label={!isLoaded ? 'Loading article' : undefined}
          className="flex flex-col gap-3"
        >
          <SkeletonText lines={3} isLoaded={isLoaded}>
            <p className="text-content-primary text-sm leading-relaxed">
              This is the real article content that appears after loading completes. The skeleton
              fades out and this text fades in smoothly.
            </p>
          </SkeletonText>
          <SkeletonButton size="md" isLoaded={isLoaded}>
            <button className="bg-primary rounded-lg px-4 py-2 text-sm font-medium text-white">
              Read more
            </button>
          </SkeletonButton>
        </div>
      </div>
    );
  },
};

// ── Card Skeleton ─────────────────────────────────────────────────
export const CardSkeleton: Story = {
  render: () => (
    <div className="border-border-default bg-surface-raised w-72 overflow-hidden rounded-xl border shadow-md">
      {/* Media placeholder */}
      <Skeleton w="full" h="40" radius="none" />
      <div className="flex flex-col gap-3 p-5">
        {/* Title */}
        <Skeleton w="3/4" h="5" radius="md" />
        {/* Description */}
        <SkeletonText lines={3} />
        {/* Footer */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2">
            <Skeleton w="6" h="6" radius="full" />
            <Skeleton w="20" h="3" radius="md" />
          </div>
          <SkeletonButton size="sm" />
        </div>
      </div>
    </div>
  ),
};

// ── Profile Skeleton ──────────────────────────────────────────────
export const ProfileSkeleton: Story = {
  render: () => (
    <div className="border-border-default bg-surface-raised flex w-80 items-center gap-4 rounded-xl border p-4">
      <SkeletonAvatar size="lg" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton w="32" h="4" radius="md" />
        <Skeleton w="24" h="3" radius="md" />
        <Skeleton w="full" h="3" radius="md" />
      </div>
    </div>
  ),
};

// ── List Skeleton ─────────────────────────────────────────────────
export const ListSkeleton: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-3" aria-busy="true" aria-label="Loading list">
      {Array.from({ length: 5 }, (_, i) => (
        <div
          key={i}
          className="border-border-default flex items-center gap-3 rounded-lg border p-3"
        >
          <Skeleton w="10" h="10" radius="lg" />
          <div className="flex flex-1 flex-col gap-1.5">
            <Skeleton w="full" h="3.5" radius="md" />
            <Skeleton w="2/3" h="3" radius="md" />
          </div>
          <SkeletonButton size="sm" />
        </div>
      ))}
    </div>
  ),
};

// ── Table Skeleton ────────────────────────────────────────────────
export const TableSkeleton: Story = {
  render: () => (
    <div className="border-border-default w-full overflow-hidden rounded-xl border">
      {/* Header */}
      <div className="bg-surface-muted border-border-default flex gap-4 border-b px-4 py-3">
        {['40%', '25%', '20%', '15%'].map((w, i) => (
          <Skeleton key={i} w={w} h="3.5" radius="md" />
        ))}
      </div>
      {/* Rows */}
      {Array.from({ length: 5 }, (_, row) => (
        <div
          key={row}
          className="border-border-default flex gap-4 border-b px-4 py-3.5 last:border-0"
        >
          <div className="flex items-center gap-2" style={{ width: '40%' }}>
            <Skeleton w="7" h="7" radius="full" />
            <Skeleton w="full" h="3.5" radius="md" />
          </div>
          <Skeleton w="25%" h="3.5" radius="md" />
          <Skeleton w="20%" h="3.5" radius="md" />
          <Skeleton w="15%" h="5" radius="full" />
        </div>
      ))}
    </div>
  ),
};

// ── Dashboard Skeleton ────────────────────────────────────────────
export const DashboardSkeleton: Story = {
  render: () => (
    <div className="flex w-full max-w-2xl flex-col gap-6">
      {/* Stat cards row */}
      <div className="grid grid-cols-3 gap-4">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="border-border-default bg-surface-raised rounded-xl border p-4">
            <div className="flex flex-col gap-2">
              <Skeleton w="16" h="3" radius="md" />
              <Skeleton w="24" h="6" radius="md" />
              <Skeleton w="20" h="3" radius="md" />
            </div>
          </div>
        ))}
      </div>
      {/* Chart placeholder */}
      <div className="border-border-default bg-surface-raised rounded-xl border p-5">
        <div className="mb-4 flex items-center justify-between">
          <Skeleton w="32" h="5" radius="md" />
          <SkeletonButton size="sm" />
        </div>
        <Skeleton w="full" h="48" radius="lg" />
      </div>
    </div>
  ),
};

// ── Playground ───────────────────────────────────────────────────
export const Playground: Story = {
  args: {
    w: 'full',
    h: '6',
    radius: 'md',
    animation: 'shimmer',
    speed: 'normal',
    color: 'default',
    isLoaded: false,
  },
  render: (args) => (
    <div className="w-64">
      <Skeleton {...args} />
    </div>
  ),
};
```

---

## 12. Skeleton Composition Patterns

### Card Skeleton (matches Card component)

```tsx
function CardSkeleton() {
  return (
    <div className="border-border-default bg-surface-raised w-full overflow-hidden rounded-xl border shadow-md">
      <Skeleton w="full" h="48" radius="none" />
      <div className="flex flex-col gap-3 p-5">
        <Skeleton w="3/4" h="5" radius="md" />
        <SkeletonText lines={2} lastLineWidth="50%" />
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <Skeleton w="6" h="6" radius="full" />
            <Skeleton w="20" h="3" radius="md" />
          </div>
          <SkeletonButton size="sm" />
        </div>
      </div>
    </div>
  );
}
```

### Profile Row Skeleton

```tsx
function ProfileRowSkeleton() {
  return (
    <div className="flex items-center gap-3 p-3">
      <SkeletonAvatar size="md" />
      <div className="flex flex-1 flex-col gap-1.5">
        <Skeleton w="32" h="3.5" radius="md" />
        <Skeleton w="24" h="3" radius="md" />
      </div>
      <SkeletonButton size="sm" />
    </div>
  );
}
```

### Page Header Skeleton

```tsx
function PageHeaderSkeleton() {
  return (
    <div className="flex flex-col gap-3 py-8">
      <Skeleton w="48" h="4" radius="md" />
      <Skeleton w="72" h="8" radius="lg" />
      <SkeletonText lines={2} lastLineWidth="70%" />
      <div className="flex gap-3 pt-2">
        <SkeletonButton size="lg" />
        <SkeletonButton size="lg" />
      </div>
    </div>
  );
}
```

### `isLoaded` Wrapper Pattern (recommended)

```tsx
function UserProfile({ userId }: { userId: string }) {
  const { data: user, isLoading } = useUser(userId);

  return (
    <div
      aria-busy={isLoading}
      aria-label={isLoading ? 'Loading user profile' : undefined}
      className="flex items-center gap-3 p-4"
    >
      <SkeletonAvatar size="md" isLoaded={!isLoading}>
        <Avatar src={user?.avatar} name={user?.name} size="md" />
      </SkeletonAvatar>
      <div className="flex flex-1 flex-col gap-1">
        <Skeleton w="32" h="4" radius="md" isLoaded={!isLoading}>
          <span className="text-content-primary text-sm font-semibold">{user?.name}</span>
        </Skeleton>
        <Skeleton w="24" h="3" radius="md" isLoaded={!isLoading}>
          <span className="text-content-secondary text-xs">{user?.role}</span>
        </Skeleton>
      </div>
    </div>
  );
}
```

---

## 13. Definition of Done Checklist

- [ ] Package created at `packages/components/skeleton/`
- [ ] Recipe created at `packages/core/theme/src/recipes/skeleton/skeleton.ts`
- [ ] Shimmer keyframe registered in `@ideasui/styles` global CSS
- [ ] Standalone BEM CSS created at `packages/core/theme/src/recipes/skeleton/skeleton.css`
- [ ] `index.ts` barrel exports all 4 components and all public types
- [ ] Exported through `@ideasui/react` master barrel
- [ ] `Skeleton` base — `w`, `h`, `radius`, `animation`, `speed`, `color`, `isLoaded` all implemented
- [ ] `animation="shimmer"` — `::before` pseudo-element gradient sweep verified
- [ ] `animation="pulse"` — opacity fade verified
- [ ] `animation="none"` — static placeholder, no animation
- [ ] All 3 `speed` values change `animation-duration` correctly
- [ ] All 3 `color` values apply correct background token
- [ ] All 7 `radius` values implemented and verified
- [ ] `isLoaded=true` + `children` — skeleton hidden, children rendered with fade-in
- [ ] `isLoaded=true` + no children — skeleton fades to `opacity: 0`
- [ ] `aria-hidden="true"` on all skeleton shapes
- [ ] `SkeletonText` — `lines`, `lastLineWidth`, `gap` props implemented
- [ ] `SkeletonText` last line always shorter than full width
- [ ] `SkeletonAvatar` — all 5 sizes (`xs`, `sm`, `md`, `lg`, `xl`) implemented
- [ ] `SkeletonAvatar hasLabel` — label line rendered below circle
- [ ] `SkeletonButton` — all 3 sizes implemented
- [ ] `SkeletonButton width="full"` — full-width button placeholder
- [ ] `prefers-reduced-motion` — shimmer and pulse disabled; static placeholder shown; fade-in disabled
- [ ] `aria-busy` container pattern documented and used in stories
- [ ] `displayName` set on all 4 components
- [ ] `data-slot` rendered on all elements per slot map
- [ ] All semantic OKLCH tokens used — no hardcoded colors or `dark:` prefixes
- [ ] `vitest-axe` passes with 0 violations (base, text, avatar, button, loaded state)
- [ ] Storybook stories created (`Default`, `AnimationModes`, `Speed`, `TextVariants`, `AvatarVariants`, `ButtonVariants`, `IsLoadedTransition`, `CardSkeleton`, `ProfileSkeleton`, `ListSkeleton`, `TableSkeleton`, `DashboardSkeleton`, `Playground`)
- [ ] Composition patterns documented (Card Skeleton, Profile Row, Page Header, `isLoaded` wrapper)
- [ ] Documentation page created at `apps/docs/content/react/components/(feedback)/skeleton.mdx`
- [ ] Monorepo `pnpm typecheck` and `pnpm lint` pass cleanly
