# Link Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `Link` (Single)
- **Package:** `@ideasui/link`
- **Directory:** `packages/components/link/`
- **Primary Exports:** `Link`
- **Category:** Navigation / Typography
- **Recipe Location:** `packages/core/theme/src/recipes/link/link.ts`

### Purpose

`Link` is a fully accessible, SEO-optimized, theme-aware anchor component for IdeasUI applications. It renders a native `<a>` element by default and supports a render prop (`as`) for framework router integration (Next.js `<Link>`, React Router `<Link>`, Remix `<Link>`, etc.) without sacrificing semantics, accessibility, or crawlability.

Key Features:

- Native `<a>` element by default — fully crawlable, SEO-correct
- `as` render prop for framework router integration (Next.js, React Router, Remix, TanStack Router)
- `isExternal` — auto-applies `target="_blank"` + `rel="noopener noreferrer"` + external icon
- `showExternalIcon` — opt-in visible external link indicator with `aria-label` suffix
- Visual variants: `default`, `underline`, `hover-underline`, `ghost`
- Color schemes: `primary`, `neutral`, `success`, `warning`, `danger`, `inherit`
- Size scale: `sm`, `md`, `lg` (inherits from parent by default)
- `isDisabled` — `aria-disabled="true"` + `tabIndex={-1}` + pointer-events none (never `disabled` attr on `<a>`)
- `isBold` — font-weight semibold
- `isBlock` — `display: block` for full-width link regions
- Semantic OKLCH color tokens — no hardcoded colors or `dark:` prefixes
- `data-slot` attributes for CSS targeting
- Zero-violation `vitest-axe` accessibility testing
- Structured data ready — renders clean `<a href>` for crawlers

### SEO & UX Principles

- **Always renders `<a href>`** — never a `<button>` or `<div>` for navigation. Crawlers and screen readers depend on `<a href>` for link discovery and navigation semantics.
- **`rel="noopener noreferrer"`** auto-applied on `isExternal` — prevents tab-napping attacks and stops the Referer header leaking to third-party domains.
- **`rel` prop is additive** — consumer-supplied `rel` values are merged with security defaults, never replaced.
- **`title` prop** — forwarded directly to `<a>` for tooltip and SEO context on icon-only links.
- **Descriptive link text** — the component does not enforce this, but the DoD checklist and A11y section document the requirement. Avoid "click here" or "read more" without context.
- **`aria-label`** — supported for icon-only links or when visible text is insufficient.
- **`download` prop** — forwarded to `<a>` for file download links; triggers browser download behavior.
- **`hreflang` prop** — forwarded to `<a>` for multilingual SEO (alternate language pages).
- **`referrerPolicy` prop** — forwarded to `<a>` for fine-grained referrer control beyond `rel`.
- **Preloading** — when using `as` with Next.js `<Link>`, the `prefetch` prop passes through the render prop contract.

---

## 2. Package Architecture & Directory Map

```
packages/components/link/
├── src/
│   ├── link.tsx          ← Link component
│   ├── link.types.ts     ← Full TypeScript interfaces with JSDoc
│   └── index.ts          ← Barrel export (public API only)
├── __tests__/
│   └── link.test.tsx     ← Vitest + Testing Library + vitest-axe
├── stories/
│   └── link.stories.tsx  ← Storybook stories
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/
└── link.ts               ← Tailwind Variants tv() recipe

packages/core/styles/src/components/
└── link.css              ← Standalone BEM CSS rules
```

### Dependency Flow

```
@ideasui/link  → @ideasui/theme, @ideasui/utils
@ideasui/react → @ideasui/link (re-export in master barrel)
```

> **Rule:** `@ideasui/link` MUST NOT import directly from other component directories. Use `workspace:*` for internal monorepo dependencies in `package.json`.

---

## 3. Component Architecture

`Link` is a **single, navigation component** — no context, no sub-components, no selection state. It wraps a native `<a>` element and delegates rendering to a framework router via the `as` render prop when provided.

### Slot Map

| Element       | `data-slot`          | Default Element | Notes                                           |
| ------------- | -------------------- | --------------- | ----------------------------------------------- |
| Root          | `link`               | `<a>`           | Native anchor or router-rendered anchor         |
| External Icon | `link-external-icon` | `<span>`        | Rendered when `isExternal` + `showExternalIcon` |

### Anatomy

```
Link (native <a> or router <Link>)
├── {children}              ← link text, icon, or ReactNode
└── ExternalIcon (optional) ← aria-hidden icon + sr-only label suffix
```

### `as` Render Prop Pattern

The `as` prop receives `LinkRenderProps` and must return a React element. The wrapper owns all styling, `data-slot`, and accessibility attributes. The render prop replaces only the underlying anchor element.

```
Consumer provides:
  as={(props) => <NextLink href={href} {...props} />}

Link wrapper passes to `as`:
  { href, className, children, aria-*, data-slot, rel, target, ... }

Result in DOM:
  <a href="/page" class="ideasui-link ..." data-slot="link">
    Link text
  </a>
```

### Usage Patterns

```
Pattern 1 — Internal navigation (plain)
  <Link href="/about">About us</Link>

Pattern 2 — External link
  <Link href="https://example.com" isExternal>Visit site</Link>

Pattern 3 — Next.js App Router
  <Link href="/dashboard" as={(p) => <NextLink href="/dashboard" {...p} />}>
    Dashboard
  </Link>

Pattern 4 — Icon-only link
  <Link href="/settings" aria-label="Settings">
    <SettingsIcon aria-hidden="true" />
  </Link>

Pattern 5 — Disabled link
  <Link href="/locked" isDisabled>Premium feature</Link>

Pattern 6 — Download link
  <Link href="/report.pdf" download="Q4-Report.pdf">Download report</Link>
```

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { Link } from '@ideasui/react';

// Basic internal link
<Link href="/about">About us</Link>

// External link — auto rel + optional icon
<Link href="https://github.com" isExternal>GitHub</Link>
<Link href="https://github.com" isExternal showExternalIcon>GitHub</Link>

// Variants
<Link href="/a" variant="default">Default</Link>
<Link href="/a" variant="underline">Underline</Link>
<Link href="/a" variant="hover-underline">Hover underline</Link>
<Link href="/a" variant="ghost">Ghost</Link>

// Colors
<Link href="/a" color="primary">Primary</Link>
<Link href="/a" color="neutral">Neutral</Link>
<Link href="/a" color="success">Success</Link>
<Link href="/a" color="warning">Warning</Link>
<Link href="/a" color="danger">Danger</Link>
<Link href="/a" color="inherit">Inherit</Link>

// Sizes
<Link href="/a" size="sm">Small</Link>
<Link href="/a" size="md">Medium</Link>
<Link href="/a" size="lg">Large</Link>

// Disabled
<Link href="/locked" isDisabled>Locked</Link>

// Bold
<Link href="/a" isBold>Bold link</Link>

// Block (full-width)
<Link href="/a" isBlock>Full-width link</Link>

// Download
<Link href="/report.pdf" download="Q4-Report.pdf">Download Q4 Report</Link>

// Icon-only with aria-label
<Link href="/settings" aria-label="Open settings">
  <SettingsIcon aria-hidden="true" />
</Link>

// Next.js App Router integration
import NextLink from 'next/link';
<Link
  href="/dashboard"
  as={(props) => <NextLink href="/dashboard" prefetch {...props} />}
>
  Dashboard
</Link>

// React Router integration
import { Link as RouterLink } from 'react-router-dom';
<Link
  href="/profile"
  as={(props) => <RouterLink to="/profile" {...props} />}
>
  Profile
</Link>

// hreflang for multilingual SEO
<Link href="/fr/accueil" hrefLang="fr">Accueil</Link>

// Custom rel
<Link href="/sponsor" rel="sponsored">Sponsor</Link>

// Anchor within page
<Link href="#section-2">Jump to section 2</Link>
```

### TypeScript Definition (`link.types.ts`)

```tsx
import type { AnchorHTMLAttributes, CSSProperties, ReactElement, ReactNode } from 'react';

export type LinkVariant = 'default' | 'underline' | 'hover-underline' | 'ghost';
export type LinkColor = 'primary' | 'neutral' | 'success' | 'warning' | 'danger' | 'inherit';
export type LinkSize = 'sm' | 'md' | 'lg';

/**
 * Props passed to the `as` render prop.
 * The render prop must spread all of these onto the underlying `<a>` element.
 */
export interface LinkRenderProps {
  readonly href: string;
  readonly className?: string;
  readonly children?: ReactNode;
  readonly target?: string;
  readonly rel?: string;
  readonly 'aria-disabled'?: 'true' | undefined;
  readonly 'aria-label'?: string;
  readonly 'aria-describedby'?: string;
  readonly 'data-slot'?: string;
  readonly tabIndex?: number;
  readonly onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  readonly onFocus?: React.FocusEventHandler<HTMLAnchorElement>;
  readonly onBlur?: React.FocusEventHandler<HTMLAnchorElement>;
  readonly download?: string | boolean;
  readonly hrefLang?: string;
  readonly referrerPolicy?: React.AnchorHTMLAttributes<HTMLAnchorElement>['referrerPolicy'];
  readonly [key: string]: unknown;
}

export interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'color'> {
  /**
   * The URL the link points to. Required.
   * Passed to `href` on the native `<a>` or forwarded to the `as` render prop.
   */
  readonly href: string;

  /**
   * Render prop for framework router integration.
   * Receives `LinkRenderProps` and must return a React element that renders an `<a>`.
   *
   * @example
   * // Next.js App Router
   * as={(props) => <NextLink href="/page" {...props} />}
   *
   * @example
   * // React Router
   * as={(props) => <RouterLink to="/page" {...props} />}
   */
  readonly as?: (props: LinkRenderProps) => ReactElement;

  /**
   * Visual style of the link underline.
   * @default 'hover-underline'
   */
  readonly variant?: LinkVariant;

  /**
   * Color scheme of the link text.
   * Use `'inherit'` to match the surrounding text color.
   * @default 'primary'
   */
  readonly color?: LinkColor;

  /**
   * Font size of the link.
   * When omitted, the link inherits the font size from its parent.
   * @default undefined (inherits)
   */
  readonly size?: LinkSize;

  /**
   * When `true`, opens the link in a new tab and automatically applies
   * `rel="noopener noreferrer"` for security. Merges with any consumer-supplied `rel`.
   * @default false
   */
  readonly isExternal?: boolean;

  /**
   * When `true` and `isExternal` is also `true`, renders a small external link
   * icon after the link text. The icon is `aria-hidden` and a visually-hidden
   * suffix "(opens in new tab)" is appended for screen readers.
   * @default false
   */
  readonly showExternalIcon?: boolean;

  /**
   * Disables the link. Sets `aria-disabled="true"` and `tabIndex={-1}`.
   * Does NOT use the `disabled` HTML attribute (invalid on `<a>`).
   * Pointer events are suppressed via CSS.
   * @default false
   */
  readonly isDisabled?: boolean;

  /**
   * Renders the link text with `font-weight: 600`.
   * @default false
   */
  readonly isBold?: boolean;

  /**
   * Renders the link as `display: block` for full-width link regions.
   * @default false
   */
  readonly isBlock?: boolean;

  /**
   * Custom CSS class names merged via `cn()`.
   */
  readonly className?: string;

  /**
   * Inline styles applied to the root element.
   */
  readonly style?: CSSProperties;

  /**
   * Link content — text, icon, or ReactNode.
   */
  readonly children?: ReactNode;
}
```

---

## 5. Design Tokens & Recipe (`packages/core/theme/src/recipes/link/link.ts`)

```tsx
import { tv, type VariantProps } from 'tailwind-variants';

export const link = tv({
  slots: {
    root: [
      'inline-flex items-center gap-1',
      'cursor-pointer rounded-sm',
      'transition-colors duration-150',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
    ],
    externalIcon: 'inline-flex items-center shrink-0',
  },

  variants: {
    variant: {
      default: {
        root: 'no-underline',
      },
      underline: {
        root: 'underline underline-offset-2 decoration-current',
      },
      'hover-underline': {
        root: 'no-underline hover:underline hover:underline-offset-2 hover:decoration-current',
      },
      ghost: {
        root: 'no-underline opacity-70 hover:opacity-100',
      },
    },

    color: {
      primary: { root: 'text-primary hover:text-primary-hover' },
      neutral: { root: 'text-neutral hover:text-neutral-hover' },
      success: { root: 'text-success hover:text-success-hover' },
      warning: { root: 'text-warning hover:text-warning-hover' },
      danger: { root: 'text-danger  hover:text-danger-hover' },
      inherit: { root: 'text-inherit' },
    },

    size: {
      sm: { root: 'text-xs' },
      md: { root: 'text-sm' },
      lg: { root: 'text-base' },
    },

    isDisabled: {
      true: {
        root: 'opacity-50 pointer-events-none cursor-not-allowed',
      },
    },

    isBold: {
      true: { root: 'font-semibold' },
    },

    isBlock: {
      true: { root: 'flex w-full' },
    },
  },

  defaultVariants: {
    variant: 'hover-underline',
    color: 'primary',
    isDisabled: false,
    isBold: false,
    isBlock: false,
  },
});

export type LinkVariants = VariantProps<typeof link>;
export type LinkReturnType = ReturnType<typeof link>;
```

---

## 6. Component Implementation

### Link (`link.tsx`)

```tsx
'use client';

import type { LinkProps, LinkRenderProps } from './link.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { link as linkRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

/** Merges consumer rel with security defaults for external links. */
function resolveRel(rel: string | undefined, isExternal: boolean): string | undefined {
  const parts = new Set(rel ? rel.split(/\s+/) : []);
  if (isExternal) {
    parts.add('noopener');
    parts.add('noreferrer');
  }
  return parts.size > 0 ? [...parts].join(' ') : undefined;
}

const ExternalIcon = (): JSX.Element => (
  <span data-slot="link-external-icon" aria-hidden="true" className="inline-flex">
    <svg
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      width="0.75em"
      height="0.75em"
      aria-hidden="true"
    >
      <path d="M1 11 10 2M4 2h6v6" />
    </svg>
  </span>
);

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  (
    {
      href,
      as: renderAs,
      variant = 'hover-underline',
      color = 'primary',
      size,
      isExternal = false,
      showExternalIcon = false,
      isDisabled = false,
      isBold = false,
      isBlock = false,
      className,
      style,
      children,
      rel,
      target,
      download,
      hrefLang,
      referrerPolicy,
      ...properties
    },
    reference,
  ): JSX.Element => {
    const styles = linkRecipe({ variant, color, size, isDisabled, isBold, isBlock });
    const resolvedRel = resolveRel(rel, isExternal);
    const resolvedTarget = isExternal ? '_blank' : target;

    const sharedProps: LinkRenderProps = {
      href,
      className: cn(styles.root(), className),
      'data-slot': 'link',
      'aria-disabled': isDisabled ? 'true' : undefined,
      tabIndex: isDisabled ? -1 : undefined,
      target: resolvedTarget,
      rel: resolvedRel,
      download,
      hrefLang,
      referrerPolicy,
      style,
      ...properties,
      children: (
        <>
          {children}
          {isExternal && showExternalIcon && (
            <>
              <ExternalIcon />
              <span className="sr-only">(opens in new tab)</span>
            </>
          )}
          {isExternal && !showExternalIcon && <span className="sr-only">(opens in new tab)</span>}
        </>
      ),
    };

    if (renderAs) {
      return renderAs(sharedProps);
    }

    return (
      <a
        ref={reference}
        href={href}
        className={cn(styles.root(), className)}
        data-slot="link"
        data-disabled={isDisabled || undefined}
        data-external={isExternal || undefined}
        aria-disabled={isDisabled ? 'true' : undefined}
        tabIndex={isDisabled ? -1 : undefined}
        target={resolvedTarget}
        rel={resolvedRel}
        download={download}
        hrefLang={hrefLang}
        referrerPolicy={referrerPolicy}
        style={style}
        {...properties}
      >
        {children}
        {isExternal && showExternalIcon && (
          <>
            <ExternalIcon />
            <span className="sr-only">(opens in new tab)</span>
          </>
        )}
        {isExternal && !showExternalIcon && <span className="sr-only">(opens in new tab)</span>}
      </a>
    );
  },
);

Link.displayName = 'IdeasUI.Link';
```

### Barrel Export (`index.ts`)

```tsx
export { Link } from './link';

export type { LinkProps, LinkRenderProps, LinkVariant, LinkColor, LinkSize } from './link.types';
```

---

## 7. Standalone BEM CSS Specification (`packages/core/theme/src/recipes/link/link.css`)

```css
/* ─── Link root ───────────────────────────────────────────────── */
.ideasui-link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  cursor: pointer;
  border-radius: 2px;
  transition:
    color 150ms ease,
    opacity 150ms ease;
  text-decoration: none;
}

.ideasui-link:focus-visible {
  outline: 2px solid oklch(var(---ideasui-color-focus));
  outline-offset: 2px;
}

/* ─── Variants ────────────────────────────────────────────────── */
.ideasui-link--underline {
  text-decoration: underline;
  text-underline-offset: 2px;
  text-decoration-color: currentColor;
}

.ideasui-link--hover-underline:hover {
  text-decoration: underline;
  text-underline-offset: 2px;
  text-decoration-color: currentColor;
}

.ideasui-link--ghost {
  opacity: 0.7;
}
.ideasui-link--ghost:hover {
  opacity: 1;
}

/* ─── Colors ──────────────────────────────────────────────────── */
.ideasui-link--primary {
  color: oklch(var(---ideasui-color-primary));
}
.ideasui-link--primary:hover {
  color: oklch(var(---ideasui-color-primary-hover));
}

.ideasui-link--neutral {
  color: oklch(var(---ideasui-color-neutral));
}
.ideasui-link--neutral:hover {
  color: oklch(var(---ideasui-color-neutral-hover));
}

.ideasui-link--success {
  color: oklch(var(---ideasui-color-success));
}
.ideasui-link--success:hover {
  color: oklch(var(---ideasui-color-success-hover));
}

.ideasui-link--warning {
  color: oklch(var(---ideasui-color-warning));
}
.ideasui-link--warning:hover {
  color: oklch(var(---ideasui-color-warning-hover));
}

.ideasui-link--danger {
  color: oklch(var(---ideasui-color-danger));
}
.ideasui-link--danger:hover {
  color: oklch(var(---ideasui-color-danger-hover));
}

.ideasui-link--inherit {
  color: inherit;
}

/* ─── Sizes ───────────────────────────────────────────────────── */
.ideasui-link--sm {
  font-size: var(--ideasui-font-size-xs);
}
.ideasui-link--md {
  font-size: var(--ideasui-font-size-sm);
}
.ideasui-link--lg {
  font-size: var(--ideasui-font-size-base);
}

/* ─── Modifiers ───────────────────────────────────────────────── */
.ideasui-link--bold {
  font-weight: 600;
}
.ideasui-link--block {
  display: flex;
  width: 100%;
}

.ideasui-link--disabled {
  opacity: 0.5;
  pointer-events: none;
  cursor: not-allowed;
}

/* ─── External icon ───────────────────────────────────────────── */
.ideasui-link__external-icon {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

/* prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
  .ideasui-link {
    transition: none;
  }
}
```

---

## 8. All Variants Reference

### Visual Variants

| `variant`                   | Underline behavior                    | Use case                                          |
| --------------------------- | ------------------------------------- | ------------------------------------------------- |
| `default`                   | Never underlined                      | Navigation bars, breadcrumbs, card titles         |
| `underline`                 | Always underlined                     | Body copy links — highest discoverability         |
| `hover-underline` (default) | Underline on hover/focus only         | Most common — clean at rest, clear on interaction |
| `ghost`                     | No underline, reduced opacity at rest | Secondary/tertiary links, icon links              |

### Color Schemes

| `color`             | Tokens used                                                  | Use case                                   |
| ------------------- | ------------------------------------------------------------ | ------------------------------------------ |
| `primary` (default) | `---ideasui-color-primary`, `---ideasui-color-primary-hover` | Standard navigation and body links         |
| `neutral`           | `---ideasui-color-neutral`, `---ideasui-color-neutral-hover` | Muted links in footers, metadata           |
| `success`           | `---ideasui-color-success`, `---ideasui-color-success-hover` | Confirmation links, success state          |
| `warning`           | `---ideasui-color-warning`, `---ideasui-color-warning-hover` | Caution links                              |
| `danger`            | `---ideasui-color-danger`, `---ideasui-color-danger-hover`   | Destructive action links, error context    |
| `inherit`           | `color: inherit`                                             | Links inside colored text blocks, headings |

### Sizes

| `size`    | Font size            | Use case                        |
| --------- | -------------------- | ------------------------------- |
| `sm`      | `text-xs`            | Footnotes, captions, metadata   |
| `md`      | `text-sm`            | Standard UI links               |
| `lg`      | `text-base`          | Hero CTAs, prominent navigation |
| _(unset)_ | Inherits from parent | Default — most flexible         |

### Special Props

| Prop               | Type        | Behavior                                                                       |
| ------------------ | ----------- | ------------------------------------------------------------------------------ |
| `isExternal`       | `boolean`   | `target="_blank"` + `rel="noopener noreferrer"` + sr-only "(opens in new tab)" |
| `showExternalIcon` | `boolean`   | Renders visible `↗` icon after text (requires `isExternal`)                    |
| `isDisabled`       | `boolean`   | `aria-disabled="true"` + `tabIndex={-1}` + `pointer-events: none`              |
| `isBold`           | `boolean`   | `font-weight: 600`                                                             |
| `isBlock`          | `boolean`   | `display: flex; width: 100%`                                                   |
| `as`               | render prop | Delegates rendering to framework router                                        |
| `download`         | `string     | boolean`                                                                       | Triggers browser file download |
| `hrefLang`         | `string`    | Alternate language hint for SEO                                                |

---

## 9. Behavior Rules

| Behavior                      | Rule                                                                                                                           |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Default element               | Always `<a href>` — never `<button>`, `<div>`, or `<span>` for navigation                                                      |
| `isExternal=true`             | Auto-applies `target="_blank"` and merges `noopener noreferrer` into `rel`                                                     |
| `rel` merging                 | Consumer `rel` values are merged with security defaults — never overwritten                                                    |
| `showExternalIcon`            | Only renders when `isExternal=true`; ignored otherwise                                                                         |
| Screen reader external hint   | `<span className="sr-only">(opens in new tab)</span>` always appended when `isExternal=true`, regardless of `showExternalIcon` |
| `isDisabled=true`             | `aria-disabled="true"` + `tabIndex={-1}` — NOT the `disabled` HTML attribute (invalid on `<a>`)                                |
| `isDisabled` click prevention | `pointer-events: none` in CSS — also add `onClick` guard if JS-level prevention is needed                                      |
| `as` render prop              | Receives full `LinkRenderProps`; must spread all props onto the underlying `<a>` element                                       |
| `as` + `href`                 | `href` is always passed both as a direct prop and inside `LinkRenderProps` for router compatibility                            |
| `size` unset                  | Link inherits font size from parent — do not default to a fixed size unless explicitly set                                     |
| `color="inherit"`             | `color: inherit` — link matches surrounding text color; useful inside headings and colored blocks                              |
| `isBlock=true`                | `display: flex; width: 100%` — use for card-level click targets and full-width list items                                      |
| `download`                    | Forwarded directly to `<a download>` — triggers browser save dialog                                                            |
| `hrefLang`                    | Forwarded to `<a hreflang>` — signals alternate language to crawlers                                                           |
| `data-slot`                   | `link` on root, `link-external-icon` on external icon span                                                                     |
| `displayName`                 | `'IdeasUI.Link'`                                                                                                               |

---

## 10. SEO & UX Decision Guide

### Link vs Button

| Concern                           | `Link`                      | `Button`                   |
| --------------------------------- | --------------------------- | -------------------------- |
| **Navigates to a URL**            | Yes — always use `Link`     | No                         |
| **Triggers an action**            | No                          | Yes — always use `Button`  |
| **Right-click → Open in new tab** | Yes — native `<a>` behavior | No                         |
| **Crawlable by search engines**   | Yes — `<a href>` is indexed | No                         |
| **Keyboard**                      | `Enter` activates           | `Enter` + `Space` activate |
| **`href` required**               | Yes                         | No                         |

> **Rule:** If it navigates, use `Link`. If it performs an action (submit, open modal, toggle), use `Button`. Never use `<button>` styled as a link for navigation — it breaks SEO, right-click behavior, and screen reader navigation.

### External Link Security

| Scenario                                      | `rel` applied                   |
| --------------------------------------------- | ------------------------------- |
| `isExternal=true`, no consumer `rel`          | `noopener noreferrer`           |
| `isExternal=true`, consumer `rel="sponsored"` | `sponsored noopener noreferrer` |
| `isExternal=false`, consumer `rel="nofollow"` | `nofollow`                      |
| `isExternal=false`, no consumer `rel`         | _(none)_                        |

- `noopener` — prevents the new tab from accessing `window.opener` (tab-napping attack vector)
- `noreferrer` — prevents the `Referer` header from being sent to the destination (privacy + security)
- `nofollow` — signals to crawlers not to pass PageRank to the linked URL (ads, UGC, sponsored)
- `sponsored` — explicit signal for paid/sponsored links (Google Search Console)
- `ugc` — user-generated content links (comments, forum posts)

### Descriptive Link Text (SEO + A11y)

Screen readers and search engines both use link text to understand destination context. The following patterns are documented in the DoD checklist:

| ❌ Avoid                                         | ✅ Prefer                                                                               |
| ------------------------------------------------ | --------------------------------------------------------------------------------------- |
| `<Link href="/report">Click here</Link>`         | `<Link href="/report">Download Q4 Report</Link>`                                        |
| `<Link href="/blog">Read more</Link>`            | `<Link href="/blog/post">Read: How we built IdeasUI</Link>`                             |
| `<Link href="/settings"><SettingsIcon /></Link>` | `<Link href="/settings" aria-label="Open settings"><SettingsIcon aria-hidden /></Link>` |

### Framework Router Integration

| Framework            | `as` prop pattern                                      |
| -------------------- | ------------------------------------------------------ |
| Next.js App Router   | `as={(p) => <NextLink href={href} prefetch {...p} />}` |
| Next.js Pages Router | `as={(p) => <NextLink href={href} {...p} />}`          |
| React Router v6      | `as={(p) => <RouterLink to={href} {...p} />}`          |
| Remix                | `as={(p) => <RemixLink to={href} {...p} />}`           |
| TanStack Router      | `as={(p) => <TanStackLink to={href} {...p} />}`        |

> **Rule:** Always use `as` for in-app navigation when using a framework router. This enables client-side navigation, prefetching, and active state detection while keeping the rendered DOM as a native `<a>` element.

---

## 11. Accessibility Requirements (WCAG 2.1 AA)

- **Native `<a href>`**: Always renders a native anchor element. Never uses `role="link"` on a non-anchor element. Screen readers, keyboard users, and crawlers all depend on `<a href>` for correct behavior.
- **Descriptive text**: Link text must describe the destination or action. Icon-only links must have `aria-label`. "Click here" and "Read more" without context fail WCAG 2.4.6 (Headings and Labels) and 2.4.4 (Link Purpose).
- **`isDisabled`**: Uses `aria-disabled="true"` + `tabIndex={-1}` — NOT the `disabled` HTML attribute (which is invalid on `<a>`). `aria-disabled` announces the disabled state to screen readers. `tabIndex={-1}` removes it from the tab order.
- **External links**: `<span className="sr-only">(opens in new tab)</span>` is always appended when `isExternal=true`. This satisfies WCAG 2.4.4 — users are warned before context changes.
- **External icon**: `aria-hidden="true"` on the icon SVG — the sr-only text carries the accessible meaning.
- **Focus ring**: `focus-visible` outline using `--ideasui-color-focus` token — visible only on keyboard navigation, not mouse click. Meets WCAG 2.4.7 (Focus Visible).
- **Contrast**: All color tokens meet 4.5:1 contrast ratio for normal text and 3:1 for large text in both light and dark modes.
- **`color="inherit"`**: Consumer is responsible for ensuring the inherited color meets contrast requirements in context.
- **`download` links**: Inform users of file type and size in the link text or `aria-label` (e.g. "Download Q4 Report (PDF, 2.4 MB)").
- **`hrefLang`**: Forwarded to `<a hreflang>` — signals language to both crawlers and assistive technologies.
- **`prefers-reduced-motion`**: `transition` on color/opacity suppressed via `@media (prefers-reduced-motion: reduce)`.
- **A11y Tests (`vitest-axe`)**:

```tsx
import { render } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Link } from '../src';

it('basic link has zero a11y violations', async () => {
  const { container } = render(<Link href="/about">About us</Link>);
  expect(await axe(container)).toHaveNoViolations();
});

it('external link has zero a11y violations', async () => {
  const { container } = render(
    <Link href="https://example.com" isExternal>
      Visit site
    </Link>,
  );
  expect(await axe(container)).toHaveNoViolations();
});

it('external link with icon has zero a11y violations', async () => {
  const { container } = render(
    <Link href="https://example.com" isExternal showExternalIcon>
      GitHub
    </Link>,
  );
  expect(await axe(container)).toHaveNoViolations();
});

it('disabled link has zero a11y violations', async () => {
  const { container } = render(
    <Link href="/locked" isDisabled>
      Locked feature
    </Link>,
  );
  expect(await axe(container)).toHaveNoViolations();
});

it('icon-only link with aria-label has zero a11y violations', async () => {
  const { container } = render(
    <Link href="/settings" aria-label="Open settings">
      <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16">
        <circle cx="8" cy="8" r="4" />
      </svg>
    </Link>,
  );
  expect(await axe(container)).toHaveNoViolations();
});

it('download link has zero a11y violations', async () => {
  const { container } = render(
    <Link href="/report.pdf" download="Q4-Report.pdf">
      Download Q4 Report (PDF)
    </Link>,
  );
  expect(await axe(container)).toHaveNoViolations();
});
```

---

## 12. Storybook Stories (`link.stories.tsx`)

```tsx
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from '../src';

const meta: Meta<typeof Link> = {
  title: 'Components/Link',
  component: Link,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Link>;

// ── Default ─────────────────────────────────────────────────────
export const Default: Story = {
  render: () => <Link href="/about">About us</Link>,
};

// ── All Variants ────────────────────────────────────────────────
export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {(['default', 'underline', 'hover-underline', 'ghost'] as const).map((variant) => (
        <Link key={variant} href="#" variant={variant}>
          {variant.charAt(0).toUpperCase() + variant.slice(1)} link
        </Link>
      ))}
    </div>
  ),
};

// ── All Colors ──────────────────────────────────────────────────
export const Colors: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      {(['primary', 'neutral', 'success', 'warning', 'danger'] as const).map((color) => (
        <Link key={color} href="#" color={color}>
          {color.charAt(0).toUpperCase() + color.slice(1)}
        </Link>
      ))}
    </div>
  ),
};

// ── Inherit Color ───────────────────────────────────────────────
export const InheritColor: Story = {
  render: () => (
    <p className="text-success text-sm">
      Your account is active.{' '}
      <Link href="/billing" color="inherit" variant="underline">
        Manage billing
      </Link>
    </p>
  ),
};

// ── All Sizes ───────────────────────────────────────────────────
export const Sizes: Story = {
  render: () => (
    <div className="flex items-baseline gap-6">
      <Link href="#" size="sm">
        Small
      </Link>
      <Link href="#" size="md">
        Medium
      </Link>
      <Link href="#" size="lg">
        Large
      </Link>
      <Link href="#">Inherited</Link>
    </div>
  ),
};

// ── External Link ───────────────────────────────────────────────
export const External: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Link href="https://github.com" isExternal>
        GitHub (sr-only hint only)
      </Link>
      <Link href="https://github.com" isExternal showExternalIcon>
        GitHub (with visible icon)
      </Link>
      <Link href="https://example.com" isExternal showExternalIcon rel="nofollow">
        Nofollow external link
      </Link>
    </div>
  ),
};

// ── Disabled ────────────────────────────────────────────────────
export const Disabled: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Link href="/premium" isDisabled>
        Premium feature (disabled)
      </Link>
      <Link href="/premium" isDisabled variant="underline" color="neutral">
        Disabled neutral underline
      </Link>
    </div>
  ),
};

// ── Bold ────────────────────────────────────────────────────────
export const Bold: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Link href="#" isBold>
        Bold primary link
      </Link>
      <Link href="#" isBold color="neutral" variant="underline">
        Bold neutral underline
      </Link>
    </div>
  ),
};

// ── Block (full-width) ──────────────────────────────────────────
export const Block: Story = {
  render: () => (
    <div className="border-border-default w-64 overflow-hidden rounded-md border">
      {['Dashboard', 'Settings', 'Billing', 'Sign out'].map((label) => (
        <Link
          key={label}
          href="#"
          isBlock
          variant="ghost"
          color="neutral"
          className="hover:bg-surface-muted px-4 py-2.5"
        >
          {label}
        </Link>
      ))}
    </div>
  ),
};

// ── Icon-Only ───────────────────────────────────────────────────
export const IconOnly: Story = {
  render: () => {
    const SettingsIcon = () => (
      <svg viewBox="0 0 16 16" fill="currentColor" width="16" height="16" aria-hidden="true">
        <path d="M8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
        <path
          fillRule="evenodd"
          d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zM2 8a6 6 0 1 1 12 0A6 6 0 0 1 2 8z"
        />
      </svg>
    );
    return (
      <div className="flex gap-4">
        <Link href="/settings" aria-label="Open settings">
          <SettingsIcon />
        </Link>
        <Link href="/settings" aria-label="Open settings" color="neutral">
          <SettingsIcon />
        </Link>
      </div>
    );
  },
};

// ── Download ────────────────────────────────────────────────────
export const Download: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Link href="/report.pdf" download="Q4-Report.pdf">
        Download Q4 Report (PDF, 2.4 MB)
      </Link>
      <Link href="/data.csv" download color="neutral" variant="underline">
        Export data as CSV
      </Link>
    </div>
  ),
};

// ── Next.js Router Integration ──────────────────────────────────
export const NextJsIntegration: Story = {
  render: () => {
    // Simulated Next.js Link — in real usage import from 'next/link'
    const MockNextLink = ({ href, ...props }: { href: string; [k: string]: unknown }) => (
      <a href={href} data-nextjs-link="true" {...props} />
    );
    return (
      <div className="flex flex-col gap-3">
        <Link href="/dashboard" as={(props) => <MockNextLink href="/dashboard" {...props} />}>
          Dashboard (Next.js Link)
        </Link>
        <Link
          href="/dashboard"
          as={(props) => <MockNextLink href="/dashboard" {...props} />}
          isExternal
          showExternalIcon
        >
          External via Next.js Link
        </Link>
      </div>
    );
  },
};

// ── In Body Copy ────────────────────────────────────────────────
export const InBodyCopy: Story = {
  render: () => (
    <p className="text-content-primary max-w-prose text-sm leading-relaxed">
      IdeasUI is built on a{' '}
      <Link href="/docs/tokens" variant="underline">
        semantic token system
      </Link>{' '}
      using OKLCH color spaces. Read the{' '}
      <Link href="/docs/getting-started" variant="underline">
        getting started guide
      </Link>{' '}
      or explore the{' '}
      <Link href="https://github.com/ideasui" isExternal showExternalIcon variant="underline">
        GitHub repository
      </Link>{' '}
      to contribute.
    </p>
  ),
};

// ── Breadcrumb Pattern ──────────────────────────────────────────
export const Breadcrumb: Story = {
  render: () => (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-1 text-sm">
        <li>
          <Link href="/" variant="default" color="neutral">
            Home
          </Link>
        </li>
        <li aria-hidden="true" className="text-content-tertiary">
          /
        </li>
        <li>
          <Link href="/components" variant="default" color="neutral">
            Components
          </Link>
        </li>
        <li aria-hidden="true" className="text-content-tertiary">
          /
        </li>
        <li>
          <span className="text-content-primary font-medium" aria-current="page">
            Link
          </span>
        </li>
      </ol>
    </nav>
  ),
};

// ── Playground ──────────────────────────────────────────────────
export const Playground: Story = {
  args: {
    href: '#',
    variant: 'hover-underline',
    color: 'primary',
    isExternal: false,
    showExternalIcon: false,
    isDisabled: false,
    isBold: false,
    isBlock: false,
    children: 'Link text',
  },
  render: (args) => <Link {...args} />,
};
```

---

## 13. Definition of Done Checklist

- [ ] Package created at `packages/components/link/`
- [ ] Recipe created at `packages/core/theme/src/recipes/link/link.ts`
- [ ] Standalone BEM CSS created at `packages/core/theme/src/recipes/link/link.css`
- [ ] `index.ts` barrel exports `Link`, `LinkRenderProps`, and all public types
- [ ] Exported through `@ideasui/react` master barrel
- [ ] Always renders native `<a href>` — never `<button>` or `<div>` for navigation
- [ ] All 4 variants (`default`, `underline`, `hover-underline`, `ghost`) implemented and verified
- [ ] All 6 color schemes (`primary`, `neutral`, `success`, `warning`, `danger`, `inherit`) implemented and verified
- [ ] All 3 sizes (`sm`, `md`, `lg`) implemented; unset size inherits from parent
- [ ] `isExternal=true` applies `target="_blank"` and merges `noopener noreferrer` into `rel`
- [ ] Consumer `rel` values are merged with security defaults — not overwritten
- [ ] `showExternalIcon=true` renders visible `↗` icon with `aria-hidden="true"`
- [ ] `<span className="sr-only">(opens in new tab)</span>` always appended when `isExternal=true`
- [ ] `isDisabled=true` sets `aria-disabled="true"` + `tabIndex={-1}` — NOT `disabled` attribute
- [ ] `isDisabled` suppresses pointer events via CSS
- [ ] `isBold=true` applies `font-weight: 600`
- [ ] `isBlock=true` applies `display: flex; width: 100%`
- [ ] `as` render prop receives full `LinkRenderProps` and delegates rendering correctly
- [ ] `as` + Next.js `<Link>` integration verified (client-side navigation, prefetch)
- [ ] `as` + React Router `<Link>` integration verified
- [ ] `download` prop forwarded to `<a download>`
- [ ] `hrefLang` prop forwarded to `<a hreflang>`
- [ ] `referrerPolicy` prop forwarded to `<a referrerpolicy>`
- [ ] `focus-visible` outline uses `--ideasui-color-focus` token — not shown on mouse click
- [ ] `color="inherit"` renders `color: inherit` correctly in colored text contexts
- [ ] `displayName` set to `'IdeasUI.Link'`
- [ ] `data-slot` rendered on `link` root and `link-external-icon`
- [ ] All semantic OKLCH tokens used — no hardcoded colors or `dark:` prefixes
- [ ] `vitest-axe` passes with 0 violations (basic, external, external+icon, disabled, icon-only, download)
- [ ] Descriptive link text requirement documented and enforced in code review checklist
- [ ] `prefers-reduced-motion` suppresses color/opacity transitions
- [ ] Storybook stories created (`Default`, `Variants`, `Colors`, `InheritColor`, `Sizes`, `External`, `Disabled`, `Bold`, `Block`, `IconOnly`, `Download`, `NextJsIntegration`, `InBodyCopy`, `Breadcrumb`, `Playground`)
- [ ] Documentation page created at `apps/docs/content/react/components/(typography)/link.mdx`
- [ ] SEO decision guide (Link vs Button) documented and linked from docs
- [ ] Monorepo `pnpm typecheck` and `pnpm lint` pass cleanly
