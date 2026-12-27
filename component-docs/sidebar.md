# Sidebar Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `Sidebar` + `SidebarProvider` + `SidebarHeader` + `SidebarContent` + `SidebarFooter` + `SidebarGroup` + `SidebarGroupLabel` + `SidebarMenu` + `SidebarItem` + `SidebarSubmenu` + `SidebarTrigger` + `SidebarRail` + `SidebarSeparator` + `SidebarInset` (Compound + Single Component Shorthand)
- **Package:** `@ideasui/sidebar`
- **Directory:** `packages/components/sidebar/`
- **Primary Exports:** `Sidebar`, `SidebarProvider`, `SidebarHeader`, `SidebarContent`, `SidebarFooter`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarMenu`, `SidebarItem`, `SidebarSubmenu`, `SidebarTrigger`, `SidebarRail`, `SidebarSeparator`, `SidebarInset`, `useSidebar` (plus dot-notation `Sidebar.Provider`, `Sidebar.Header`, `Sidebar.Content`, `Sidebar.Footer`, `Sidebar.Group`, `Sidebar.GroupLabel`, `Sidebar.Menu`, `Sidebar.Item`, `Sidebar.Submenu`, `Sidebar.Trigger`, `Sidebar.Rail`, `Sidebar.Separator`, `Sidebar.Inset`)
- **Category:** Navigation / Layout
- **Recipe Location:** `packages/core/theme/src/recipes/sidebar/sidebar.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/sidebar/sidebar.css`

### Purpose

`Sidebar` provides a collapsible, responsive application navigation shell for dashboards, docs sites, admin panels, and SaaS workspaces. It supports desktop rail/offcanvas collapse, mobile slide-over drawer behavior (reusing **`@ideasui/overlay`**), nested collapsible sections, active link indication, and both **Single Component (Shorthand)** and **Compound** APIs.

Key Features:

- **Compound + Single Component (Shorthand) APIs** — pass `items`, `header`, `footer`, `activeKey` directly to `<Sidebar />` **or** compose `<Sidebar.Header>`, `<Sidebar.Content>`, `<Sidebar.Group>`, `<Sidebar.Menu>`, `<Sidebar.Item>`, `<Sidebar.Footer>` manually
- **Collapsible modes** — `icon` (collapses to compact icon rail with labels hidden), `offcanvas` (slides off-screen), `none` (always expanded)
- **Visual variants** — `sidebar` (flush with border), `floating` (elevated rounded panel with margin), `inset` (paired with `Sidebar.Inset` content frame)
- **Side placement** — `left` (default) or `right`
- **Responsive mobile drawer** — automatically renders as an accessible overlay drawer on small viewports using `@ideasui/overlay` (`OverlayBackdrop`, `OVERLAY_Z_INDEX.drawer = 70`)
- **Controlled & uncontrolled state** — `isCollapsed` + `onCollapsedChange` / `defaultCollapsed`, plus `isMobileOpen` + `onMobileOpenChange`
- **Keyboard shortcut toggle** — optional `Cmd+B` / `Ctrl+B` shortcut via `enableShortcut` (default `true`)
- **Nested submenus** — expandable navigation groups via `Sidebar.Submenu`
- **Optional edge rail** — `Sidebar.Rail` clickable vertical resize/toggle handle
- **Width customization** — CSS custom properties `--sidebar-width` (`16rem`), `--sidebar-width-icon` (`3.5rem`), `--sidebar-width-mobile` (`18rem`)
- **Real IdeasUI OKLCH tokens** — `bg-surface`, `bg-surface-subtle`, `bg-surface-muted`, `border-border-base`, `text-content-primary`, `text-content-secondary`, `bg-primary-subtle`, `text-primary`, `data-[focus-visible]:outline-border-focus`
- **`'use client'` SSR-safe entrypoint**
- **Zero-violation `vitest-axe` accessibility testing**

---

## 2. Package Architecture & Directory Map

```
packages/components/sidebar/
├── src/
│   ├── sidebar.tsx                 ← Root Sidebar + shorthand rendering + dot-notation attachments
│   ├── sidebar-provider.tsx        ← State provider (desktop collapsed, mobile open, shortcut)
│   ├── sidebar-header.tsx          ← Top branding / workspace switcher region
│   ├── sidebar-content.tsx         ← Scrollable navigation region
│   ├── sidebar-footer.tsx          ← Bottom user / settings region
│   ├── sidebar-group.tsx           ← Section grouping container
│   ├── sidebar-group-label.tsx     ← Non-interactive group heading
│   ├── sidebar-menu.tsx            ← Semantic <ul> navigation list
│   ├── sidebar-item.tsx            ← Action button or <a> link (aria-current="page")
│   ├── sidebar-submenu.tsx         ← Expandable nested navigation group
│   ├── sidebar-trigger.tsx         ← Toggle button (desktop collapse / mobile drawer)
│   ├── sidebar-rail.tsx            ← Interactive edge toggle rail
│   ├── sidebar-separator.tsx       ← Horizontal divider
│   ├── sidebar-inset.tsx           ← Main content sibling area for inset variant
│   ├── sidebar-context.ts          ← SidebarContext + useSidebar hook
│   ├── sidebar.types.ts            ← Full TypeScript interfaces with JSDoc
│   └── index.ts                    ← 'use client' barrel export
├── __tests__/
│   └── sidebar.test.tsx            ← Vitest + RTL + vitest-axe
├── stories/
│   └── sidebar.stories.tsx         ← Storybook stories (@storybook/react-vite)
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/sidebar/
├── sidebar.ts                      ← Tailwind Variants tv() slot recipe
├── sidebar.css                     ← @layer components standalone BEM CSS
└── index.ts                        ← Recipe barrel export
```

### Dependency Flow

```
@ideasui/sidebar → @ideasui/overlay, @ideasui/theme, @ideasui/utils
@ideasui/react   → @ideasui/sidebar (re-export in master barrel)
```

---

## 3. Component Architecture

### Slot Map

| Sub-Component       | `data-slot`           | Default Element  | Notes                                                |
| ------------------- | --------------------- | ---------------- | ---------------------------------------------------- |
| `SidebarProvider`   | `sidebar-provider`    | `<div>`          | Flex layout shell & CSS width variable host          |
| `Sidebar`           | `sidebar`             | `<aside>`        | Primary landmark (`data-state="expanded/collapsed"`) |
| `SidebarHeader`     | `sidebar-header`      | `<div>`          | Pinned top header                                    |
| `SidebarContent`    | `sidebar-content`     | `<nav>`          | `overflow-y-auto`, `aria-label="Sidebar navigation"` |
| `SidebarFooter`     | `sidebar-footer`      | `<div>`          | Pinned bottom footer                                 |
| `SidebarGroup`      | `sidebar-group`       | `<div>`          | Groups related menu items                            |
| `SidebarGroupLabel` | `sidebar-group-label` | `<div>`          | Section title (hidden in `icon` collapsed mode)      |
| `SidebarMenu`       | `sidebar-menu`        | `<ul>`           | Semantic navigation list                             |
| `SidebarItem`       | `sidebar-item`        | `<a>`/`<button>` | Active state exposes `aria-current="page"`           |
| `SidebarSubmenu`    | `sidebar-submenu`     | `<div>`          | Expandable child group (`aria-expanded`)             |
| `SidebarTrigger`    | `sidebar-trigger`     | `<button>`       | Explicit `aria-label="Toggle sidebar"`               |
| `SidebarRail`       | `sidebar-rail`        | `<button>`       | Edge handle to collapse/expand on desktop            |
| `SidebarSeparator`  | `sidebar-separator`   | `<hr>`           | Divider line                                         |
| `SidebarInset`      | `sidebar-inset`       | `<main>`         | Main workspace area beside sidebar                   |

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { Sidebar } from '@ideasui/react';
import { Home, Inbox, Settings, Users } from 'lucide-react';

// 1. Single Component (Shorthand)
<Sidebar.Provider>
  <Sidebar
    activeKey="home"
    collapsible="icon"
    header={<span className="font-semibold">IdeasUI</span>}
    items={[
      { id: 'home', label: 'Home', href: '/', icon: <Home className="size-4" /> },
      { id: 'inbox', label: 'Inbox', href: '/inbox', icon: <Inbox className="size-4" />, badge: '12' },
      { id: 'team', label: 'Team', href: '/team', icon: <Users className="size-4" /> },
      { id: 'settings', label: 'Settings', href: '/settings', icon: <Settings className="size-4" /> },
    ]}
    footer={<span className="text-content-muted text-xs">v1.0.0</span>}
  />
  <Sidebar.Inset>
    <header className="flex items-center gap-2 border-b border-border-base p-4">
      <Sidebar.Trigger />
      <h1 className="text-lg font-semibold">Dashboard</h1>
    </header>
    <div className="p-6">Main workspace content</div>
  </Sidebar.Inset>
</Sidebar.Provider>

// 2. Compound API (Full Control)
<Sidebar.Provider defaultCollapsed={false}>
  <Sidebar variant="floating" collapsible="icon">
    <Sidebar.Header>Workspace</Sidebar.Header>
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.GroupLabel>Overview</Sidebar.GroupLabel>
        <Sidebar.Menu>
          <Sidebar.Item icon={<Home className="size-4" />} isActive href="/">
            Dashboard
          </Sidebar.Item>
          <Sidebar.Submenu icon={<Users className="size-4" />} label="Organization">
            <Sidebar.Item href="/members">Members</Sidebar.Item>
            <Sidebar.Item href="/roles">Roles</Sidebar.Item>
          </Sidebar.Submenu>
        </Sidebar.Menu>
      </Sidebar.Group>
      <Sidebar.Separator />
    </Sidebar.Content>
    <Sidebar.Footer>Account</Sidebar.Footer>
    <Sidebar.Rail />
  </Sidebar>
  <Sidebar.Inset>Page content</Sidebar.Inset>
</Sidebar.Provider>
```

### TypeScript Definition (`sidebar.types.ts`)

```tsx
import type { HTMLAttributes, Key, ReactNode } from 'react';

export type SidebarSide = 'left' | 'right';
export type SidebarVariant = 'sidebar' | 'floating' | 'inset';
export type SidebarCollapsible = 'offcanvas' | 'icon' | 'none';

export interface SidebarItemConfig {
  /** Unique item identifier. */
  readonly id: Key;
  /** Visible navigation label. */
  readonly label: ReactNode;
  /** Navigation href (renders `<a>` when provided). */
  readonly href?: string;
  /** Leading icon element (remains visible in `icon` collapsed mode). */
  readonly icon?: ReactNode;
  /** Trailing badge count or metadata. */
  readonly badge?: ReactNode;
  /** Disables interaction for this item. @default false */
  readonly isDisabled?: boolean;
  /** Optional nested submenu items. */
  readonly children?: readonly SidebarItemConfig[];
}

export interface SidebarClassNames {
  readonly base?: string;
  readonly header?: string;
  readonly content?: string;
  readonly footer?: string;
  readonly group?: string;
  readonly groupLabel?: string;
  readonly menu?: string;
  readonly item?: string;
  readonly separator?: string;
  readonly rail?: string;
}

export interface SidebarProviderProps extends HTMLAttributes<HTMLDivElement> {
  /** Controlled desktop collapsed state. */
  readonly isCollapsed?: boolean;
  /** Uncontrolled initial desktop collapsed state. @default false */
  readonly defaultCollapsed?: boolean;
  /** Fired when desktop collapsed state changes. */
  readonly onCollapsedChange?: (collapsed: boolean) => void;
  /** Controlled mobile drawer open state. */
  readonly isMobileOpen?: boolean;
  /** Fired when mobile drawer open state changes. */
  readonly onMobileOpenChange?: (open: boolean) => void;
  /** Enables `Cmd+B` / `Ctrl+B` toggle shortcut. @default true */
  readonly enableShortcut?: boolean;
  readonly children: ReactNode;
}

export interface SidebarProps extends HTMLAttributes<HTMLElement> {
  /** Anchor side in layout. @default 'left' */
  readonly side?: SidebarSide;
  /** Visual framing variant. @default 'sidebar' */
  readonly variant?: SidebarVariant;
  /** Desktop collapse mode. @default 'icon' */
  readonly collapsible?: SidebarCollapsible;
  /** Shorthand header content. */
  readonly header?: ReactNode;
  /** Shorthand footer content. */
  readonly footer?: ReactNode;
  /** Shorthand navigation items. */
  readonly items?: readonly SidebarItemConfig[];
  /** Active item key for shorthand mode. */
  readonly activeKey?: Key;
  /** Callback fired when a shorthand item is clicked. */
  readonly onNavigate?: (key: Key) => void;
  /** Slot class name overrides. */
  readonly classNames?: SidebarClassNames;
}
```

---

## 5. Animation, Layout & Responsive Rules

- **Width transitions:** Smoothly animates `width` (or `transform: translateX` for `offcanvas`/mobile) using `cubic-bezier(0.16, 1, 0.3, 1)` over `200ms`.
- **No Tailwind v4 `translate-*` conflict:** Never mix CSS `transform:` rules with Tailwind v4 `translate-*` utilities on the same node.
- **Mobile drawer:** Below `768px` (configurable via media query hook), switches cleanly to a fixed overlay drawer at `OVERLAY_Z_INDEX.drawer` (`70`) with backdrop dismiss and `Escape` close.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` disables collapse and slide transitions.

---

## 6. Accessibility Requirements (WCAG 2.1 AA)

- Uses semantic `<aside>`, `<nav aria-label="...">`, `<ul>` / `<li>`, `<a>` (links) and `<button>` (actions/toggles)
- Active navigation item exposes `aria-current="page"`
- Submenu toggles expose `aria-expanded` and `aria-controls`
- Collapsed `icon`-mode items must retain an accessible name (`aria-label` or visually hidden text) when label text is visually hidden
- Mobile drawer traps focus, dismisses on `Escape`, and restores focus to `Sidebar.Trigger` on close
- Visible focus ring via `data-[focus-visible]:outline-border-focus`
- Must pass `vitest-axe` with **zero violations** (expanded, collapsed `icon` mode, and mobile drawer open)

---

## 7. Docs Showcases (`apps/docs/showcase/sidebar/`)

| Demo Key                   | File                           | Description                                              |
| -------------------------- | ------------------------------ | -------------------------------------------------------- |
| `sidebar-default`          | `sidebar/default.tsx`          | Basic compound sidebar with header, groups, and footer   |
| `sidebar-shorthand`        | `sidebar/shorthand.tsx`        | Single Component (Shorthand) using `items` prop          |
| `sidebar-collapsible-icon` | `sidebar/collapsible-icon.tsx` | Collapses smoothly to compact icon rail                  |
| `sidebar-offcanvas`        | `sidebar/offcanvas.tsx`        | Slides fully off-canvas when collapsed                   |
| `sidebar-variants`         | `sidebar/variants.tsx`         | `sidebar`, `floating`, and `inset` variants              |
| `sidebar-right`            | `sidebar/right.tsx`            | Right-anchored inspector/navigation sidebar              |
| `sidebar-submenu`          | `sidebar/submenu.tsx`          | Nested collapsible submenu items                         |
| `sidebar-badges`           | `sidebar/badges.tsx`           | Navigation items with notification counts/badges         |
| `sidebar-controlled`       | `sidebar/controlled.tsx`       | Controlled collapse state + `Cmd+B`/`Ctrl+B` shortcut    |
| `sidebar-mobile`           | `sidebar/mobile.tsx`           | Responsive mobile drawer preview with backdrop & trigger |

---

## 8. Definition of Done Checklist

Follow [COMPONENT_CHECKLIST.md](../docs/COMPONENT_CHECKLIST.md):

- [ ] Package created at `packages/components/sidebar/` with `'use client';` in `src/index.ts`
- [ ] Reuses `@ideasui/overlay` (`OverlayBackdrop`, `OVERLAY_Z_INDEX`) via `workspace:*`
- [ ] Compound dot-notation + named exports + **Single Component (Shorthand)** (`items`, `header`, `footer`, `activeKey`)
- [ ] Added to `packages/core/react/package.json` + `src/index.ts` and linked via `pnpm install --offline`
- [ ] Recipe & `@layer components` CSS created at `packages/core/theme/src/recipes/sidebar/` and imported in `recipes/index.css`
- [ ] Registered in `scripts/props-extractor/props-extractor.config.mjs` and extracted via `pnpm extract:props`
- [ ] Registered in `meta.json`, `components/index.mdx`, `components-registry.ts`, `thumbnail-previews.tsx`, `components-bem.ts`, and `showcase/index.ts`
- [ ] MDX page created at `apps/docs/content/react/components/(navigation)/sidebar.mdx`
- [ ] Storybook stories created using `@storybook/react-vite`
- [ ] Builds (`@ideasui/theme`, `@ideasui/sidebar`, `@ideasui/styles`, `@ideasui/react`), `eslint --max-warnings=0`, typecheck, and `vitest-axe` pass cleanly
