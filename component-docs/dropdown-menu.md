# Dropdown Menu Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `DropdownMenu` + `DropdownMenuTrigger` + `DropdownMenuContent` + `DropdownMenuItem` + `DropdownMenuSection` + `DropdownMenuLabel` + `DropdownMenuSeparator` + `DropdownMenuShortcut` + `DropdownMenuSubmenu` (Compound + Single Component Shorthand)
- **Package:** `@ideasui/dropdown-menu`
- **Directory:** `packages/components/dropdown-menu/`
- **Primary Exports:** `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuSection`, `DropdownMenuLabel`, `DropdownMenuSeparator`, `DropdownMenuShortcut`, `DropdownMenuSubmenu` (plus dot-notation `DropdownMenu.Trigger`, `DropdownMenu.Content`, `DropdownMenu.Item`, `DropdownMenu.Section`, `DropdownMenu.Label`, `DropdownMenu.Separator`, `DropdownMenu.Shortcut`, `DropdownMenu.Submenu`)
- **Category:** Overlays & Floating
- **Recipe Location:** `packages/core/theme/src/recipes/dropdown-menu/dropdown-menu.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/dropdown-menu/dropdown-menu.css`

### Purpose

`DropdownMenu` displays a contextual list of actions, links, or selectable options anchored to a trigger element. It reuses **`@ideasui/overlay`** (`OverlayPositioner`, `OVERLAY_Z_INDEX.dropdown = 50`, `shouldFlip`, portal, SSR safety) and React Aria (`MenuTrigger`, `Menu`, `MenuItem`, `MenuSection`, `SubmenuTrigger`, `Header`, `Separator`) for full WCAG 2.1 AA compliance, typeahead search, nested submenus, and keyboard navigation.

Key Features:

- **Built on `@ideasui/overlay`** — zero duplicated positioning, flipping, z-index, or portal logic (renders cleanly inside `Modal` when stacked)
- **Compound + Single Component (Shorthand) APIs** — pass an `items` array directly to `<DropdownMenu />` **or** compose `<DropdownMenu.Trigger>`, `<DropdownMenu.Content>`, `<DropdownMenu.Section>`, `<DropdownMenu.Item>`, `<DropdownMenu.Separator>`, `<DropdownMenu.Submenu>` manually
- **Actions, links, and selection** — supports `onAction`, `href` navigation links, and `selectionMode` (`'none'`, `'single'`, `'multiple'`) with controlled/uncontrolled `selectedKeys` & `defaultSelectedKeys`
- **Nested submenus** — `DropdownMenu.Submenu` powered by React Aria `SubmenuTrigger`
- **Rich item anatomy** — `startContent` (icons/avatars), `label`, `description`, `endContent`, `shortcut` (`⌘K`), `color` (`default`, `danger`, etc.), `isDisabled`
- **Auto-flip positioning** — opens downward by default and flips upward when viewport space is insufficient (`placement`, `offset`, `shouldFlip`)
- **Size & radius scale** — `sm`, `md`, `lg` sizes with consistent spacing aligned to `@ideasui/select` and `@ideasui/input-field`
- **Scrollbar-safe open/close** — defaults popover to `isNonModal={true}` to prevent page scrollbar lock/blink on open
- **Full keyboard & screen-reader accessibility** — `ArrowDown`/`ArrowUp` navigation, `ArrowRight`/`ArrowLeft` submenu open/close, `Home`/`End`, `Enter`/`Space`, `Escape`, typeahead, focus restoration to trigger
- **Real IdeasUI OKLCH tokens** — `bg-surface-overlay`, `border-border-base`, `text-content-primary`, `text-content-secondary`, `bg-surface-muted`, `text-danger`, `data-[focus-visible]:outline-border-focus`
- **`'use client'` SSR-safe entrypoint**
- **Zero-violation `vitest-axe` accessibility testing**

---

## 2. Package Architecture & Directory Map

```
packages/components/dropdown-menu/
├── src/
│   ├── dropdown-menu.tsx             ← Root DropdownMenu + shorthand rendering + dot-notation attachments
│   ├── dropdown-menu-trigger.tsx     ← Trigger wrapper (React Aria Pressable / Button passthrough)
│   ├── dropdown-menu-content.tsx     ← Reuses @ideasui/overlay OverlayPositioner + AriaMenu
│   ├── dropdown-menu-item.tsx        ← AriaMenuItem with icon, description, shortcut, checkmark
│   ├── dropdown-menu-section.tsx     ← AriaMenuSection wrapper
│   ├── dropdown-menu-label.tsx       ← AriaHeader section label
│   ├── dropdown-menu-separator.tsx   ← AriaSeparator divider line
│   ├── dropdown-menu-shortcut.tsx    ← Right-aligned <kbd> shortcut hint
│   ├── dropdown-menu-submenu.tsx     ← AriaSubmenuTrigger nested menu
│   ├── dropdown-menu-context.ts      ← DropdownMenuContext + required hook
│   ├── dropdown-menu.types.ts        ← Full TypeScript interfaces with JSDoc
│   └── index.ts                      ← 'use client' barrel export
├── __tests__/
│   └── dropdown-menu.test.tsx        ← Vitest + RTL + vitest-axe
├── stories/
│   └── dropdown-menu.stories.tsx     ← Storybook stories (@storybook/react-vite)
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/dropdown-menu/
├── dropdown-menu.ts                  ← Tailwind Variants tv() slot recipe
├── dropdown-menu.css                 ← @layer components standalone BEM CSS
└── index.ts                          ← Recipe barrel export
```

### Dependency Flow

```
@ideasui/dropdown-menu → @ideasui/overlay, @ideasui/theme, @ideasui/utils, react-aria-components
@ideasui/react         → @ideasui/dropdown-menu (re-export in master barrel)
```

---

## 3. Component Architecture

### Slot Map

| Sub-Component           | `data-slot`               | Default Element | Notes                                                     |
| ----------------------- | ------------------------- | --------------- | --------------------------------------------------------- |
| `DropdownMenu`          | `dropdown-menu`           | React Aria root | `MenuTrigger` state & context provider                    |
| `DropdownMenuTrigger`   | `dropdown-menu-trigger`   | child / button  | Receives `aria-haspopup="menu"`, `aria-expanded`          |
| `DropdownMenuContent`   | `dropdown-menu-content`   | `<div>`         | Inside `OverlayPositioner` (`layer="dropdown"`, `z-[50]`) |
| `DropdownMenuSection`   | `dropdown-menu-section`   | `<section>`     | Groups related items with optional label                  |
| `DropdownMenuLabel`     | `dropdown-menu-label`     | `<header>`      | Non-interactive section heading                           |
| `DropdownMenuItem`      | `dropdown-menu-item`      | `<div>`         | `role="menuitem"` / `menuitemcheckbox` / `menuitemradio`  |
| `DropdownMenuSeparator` | `dropdown-menu-separator` | `<hr>`          | Visual + semantic separator (`role="separator"`)          |
| `DropdownMenuShortcut`  | `dropdown-menu-shortcut`  | `<kbd>`         | Trailing keyboard shortcut hint                           |
| `DropdownMenuSubmenu`   | `dropdown-menu-submenu`   | `<div>`         | Nested submenu trigger + indicator chevron                |

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { Button, DropdownMenu } from '@ideasui/react';
import { Copy, Pencil, Trash2 } from 'lucide-react';

// 1. Single Component (Shorthand)
<DropdownMenu
  trigger={<Button variant="outline">Actions</Button>}
  items={[
    { id: 'edit', label: 'Edit', shortcut: '⌘E', startContent: <Pencil className="size-4" /> },
    { id: 'copy', label: 'Duplicate', shortcut: '⌘D', startContent: <Copy className="size-4" /> },
    { id: 'delete', label: 'Delete', color: 'danger', shortcut: '⌫', startContent: <Trash2 className="size-4" /> },
  ]}
  onAction={(key) => console.log('Selected:', key)}
/>

// 2. Compound API (Full Control)
<DropdownMenu>
  <DropdownMenu.Trigger>
    <Button variant="outline">Account</Button>
  </DropdownMenu.Trigger>
  <DropdownMenu.Content placement="bottom start" selectionMode="single" defaultSelectedKeys={['system']}>
    <DropdownMenu.Section>
      <DropdownMenu.Label>Appearance</DropdownMenu.Label>
      <DropdownMenu.Item id="light">Light</DropdownMenu.Item>
      <DropdownMenu.Item id="dark">Dark</DropdownMenu.Item>
      <DropdownMenu.Item id="system">System</DropdownMenu.Item>
    </DropdownMenu.Section>
    <DropdownMenu.Separator />
    <DropdownMenu.Submenu label="More options">
      <DropdownMenu.Item id="export">Export CSV</DropdownMenu.Item>
      <DropdownMenu.Item id="print">Print view</DropdownMenu.Item>
    </DropdownMenu.Submenu>
    <DropdownMenu.Separator />
    <DropdownMenu.Item id="delete" color="danger">
      Delete account
      <DropdownMenu.Shortcut>⌘⌫</DropdownMenu.Shortcut>
    </DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu>
```

### TypeScript Definition (`dropdown-menu.types.ts`)

```tsx
import type { Key, ReactNode } from 'react';
import type { Selection } from 'react-aria-components';

export type DropdownMenuSize = 'sm' | 'md' | 'lg';
export type DropdownMenuItemColor = 'default' | 'primary' | 'success' | 'warning' | 'danger';
export type DropdownMenuSelectionMode = 'none' | 'single' | 'multiple';
export type DropdownMenuPlacement =
  'bottom' | 'bottom start' | 'bottom end' | 'top' | 'top start' | 'top end' | 'start' | 'end';

export interface DropdownMenuItemConfig {
  /** Unique item identifier. */
  readonly id: Key;
  /** Visible item label. */
  readonly label: ReactNode;
  /** Optional secondary helper description. */
  readonly description?: ReactNode;
  /** Leading icon or avatar. */
  readonly startContent?: ReactNode;
  /** Trailing badge, icon, or metadata. */
  readonly endContent?: ReactNode;
  /** Trailing keyboard shortcut text (e.g. `⌘K`). */
  readonly shortcut?: string;
  /** Semantic color accent. @default 'default' */
  readonly color?: DropdownMenuItemColor;
  /** Navigates as a link when provided. */
  readonly href?: string;
  /** Disables interaction for this item. @default false */
  readonly isDisabled?: boolean;
  /** Renders a separator directly below this item. @default false */
  readonly hasSeparatorAfter?: boolean;
  /** Optional nested submenu items. */
  readonly children?: readonly DropdownMenuItemConfig[];
}

export interface DropdownMenuClassNames {
  readonly popover?: string;
  readonly menu?: string;
  readonly section?: string;
  readonly label?: string;
  readonly item?: string;
  readonly description?: string;
  readonly shortcut?: string;
  readonly separator?: string;
}

export interface DropdownMenuProps {
  /** Controlled open state. */
  readonly isOpen?: boolean;
  /** Uncontrolled initial open state. @default false */
  readonly defaultOpen?: boolean;
  /** Fired when open state changes. */
  readonly onOpenChange?: (isOpen: boolean) => void;
  /** Trigger element for shorthand API. */
  readonly trigger?: ReactNode;
  /** Shorthand item definitions rendered inside `DropdownMenuContent`. */
  readonly items?: readonly DropdownMenuItemConfig[];
  /** Preferred popover placement relative to trigger. @default 'bottom start' */
  readonly placement?: DropdownMenuPlacement;
  /** Automatically flip placement when viewport space is insufficient. @default true */
  readonly shouldFlip?: boolean;
  /** Gap between trigger and menu popover in pixels. @default 6 */
  readonly offset?: number;
  /** Menu item density preset. @default 'md' */
  readonly size?: DropdownMenuSize;
  /** Selection mode for menu items. @default 'none' */
  readonly selectionMode?: DropdownMenuSelectionMode;
  /** Controlled selected keys. */
  readonly selectedKeys?: 'all' | Iterable<Key>;
  /** Uncontrolled initial selected keys. */
  readonly defaultSelectedKeys?: 'all' | Iterable<Key>;
  /** Fired when selection changes. */
  readonly onSelectionChange?: (keys: Selection) => void;
  /** Fired when an action item is activated. */
  readonly onAction?: (key: Key) => void;
  /** Closes menu after selecting an item. @default true (false for multiple) */
  readonly closeOnSelect?: boolean;
  /** Disables the menu trigger. @default false */
  readonly isDisabled?: boolean;
  /** Prevents scroll-lock blink on page open. @default true */
  readonly isNonModal?: boolean;
  /** Slot class name overrides. */
  readonly classNames?: DropdownMenuClassNames;
  /** Custom class names merged onto the menu list. */
  readonly className?: string;
  /** Compound children (`DropdownMenu.Trigger`, `DropdownMenu.Content`). */
  readonly children?: ReactNode;
}
```

---

## 5. Animation, Positioning & Stacking Rules

- **Layering:** Uses `OVERLAY_Z_INDEX.dropdown` (`50`) via `@ideasui/overlay` `OverlayPositioner`, with safe inline override/elevation when rendered inside a `Modal` (`z-[70]`) so menus inside dialogs remain interactive.
- **Auto-flip:** `shouldFlip={true}` flips from `bottom` to `top` automatically when bottom viewport space is constrained.
- **No scrollbar blink:** Defaults `isNonModal={true}` so opening a dropdown menu does not toggle `overflow: hidden` on `<html>` / `<body>`.
- **Animations:** Subtle `opacity` + `transform: scale(0.97) translateY(-4px)` → `scale(1) translateY(0)` entrance (never mixing CSS `transform:` with Tailwind v4 `scale-*` / `translate-*` utilities).
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` disables open/close transitions and animations.

---

## 6. Accessibility Requirements (WCAG 2.1 AA)

- Built on React Aria `MenuTrigger`, `Menu`, `MenuItem`, `MenuSection`, `SubmenuTrigger`, `Header`, and `Separator`
- Trigger exposes `aria-haspopup="menu"` and `aria-expanded`
- Keyboard navigation:
  - `Enter` / `Space` / `ArrowDown` on trigger opens menu and focuses first item
  - `ArrowUp` on trigger opens menu and focuses last item
  - `ArrowDown` / `ArrowUp` moves focus between enabled items (skipping disabled items & separators)
  - `Home` / `End` jumps to first / last enabled item
  - `ArrowRight` opens a focused submenu; `ArrowLeft` closes submenu and returns focus to parent item
  - `Escape` closes the menu and restores focus to the trigger
  - Typeahead focuses matching items by label
- Selection roles: `menuitem` (`none`), `menuitemradio` (`single`), `menuitemcheckbox` (`multiple`) with `aria-checked`
- Clear focus indicator using `data-[focused]` / `data-[focus-visible]:outline-border-focus`
- Must pass `vitest-axe` with **zero violations** (open menu, with sections, selection modes, and disabled items)

---

## 7. Docs Showcases (`apps/docs/showcase/dropdown-menu/`)

| Demo Key                         | File                                 | Description                                              |
| -------------------------------- | ------------------------------------ | -------------------------------------------------------- |
| `dropdown-menu-default`          | `dropdown-menu/default.tsx`          | Basic compound dropdown menu with actions & icons        |
| `dropdown-menu-shorthand`        | `dropdown-menu/shorthand.tsx`        | Single Component (Shorthand) using `trigger` + `items`   |
| `dropdown-menu-icons-shortcuts`  | `dropdown-menu/icons-shortcuts.tsx`  | Start icons, descriptions, and `<kbd>` shortcut hints    |
| `dropdown-menu-sections`         | `dropdown-menu/sections.tsx`         | Grouped sections with labels and separators              |
| `dropdown-menu-selection-single` | `dropdown-menu/selection-single.tsx` | Single selection mode (radio checkmarks)                 |
| `dropdown-menu-selection-multi`  | `dropdown-menu/selection-multi.tsx`  | Multiple selection mode (checkboxes, stays open)         |
| `dropdown-menu-submenu`          | `dropdown-menu/submenu.tsx`          | Nested cascading submenu via `DropdownMenu.Submenu`      |
| `dropdown-menu-placement`        | `dropdown-menu/placement.tsx`        | `bottom start`, `bottom end`, `top start`, auto-flip     |
| `dropdown-menu-sizes`            | `dropdown-menu/sizes.tsx`            | `sm`, `md`, and `lg` density presets                     |
| `dropdown-menu-colors`           | `dropdown-menu/colors.tsx`           | Destructive (`danger`) and semantic item variants        |
| `dropdown-menu-disabled`         | `dropdown-menu/disabled.tsx`         | Disabled items and disabled menu trigger                 |
| `dropdown-menu-in-modal`         | `dropdown-menu/in-modal.tsx`         | Composing `DropdownMenu` cleanly inside a `Modal` dialog |

---

## 8. Definition of Done Checklist

Follow [COMPONENT_CHECKLIST.md](../docs/COMPONENT_CHECKLIST.md):

- [ ] Package created at `packages/components/dropdown-menu/` with `'use client';` in `src/index.ts`
- [ ] Reuses `@ideasui/overlay` (`OverlayPositioner`, `OVERLAY_Z_INDEX`) via `workspace:*`
- [ ] Compound dot-notation + named exports + **Single Component (Shorthand)** (`trigger`, `items`)
- [ ] Added to `packages/core/react/package.json` + `src/index.ts` and linked via `pnpm install --offline`
- [ ] Recipe & `@layer components` CSS created at `packages/core/theme/src/recipes/dropdown-menu/` and imported in `recipes/index.css`
- [ ] Registered in `scripts/props-extractor/props-extractor.config.mjs` and extracted via `pnpm extract:props`
- [ ] Registered in `meta.json`, `components/index.mdx`, `components-registry.ts`, `thumbnail-previews.tsx`, `components-bem.ts`, and `showcase/index.ts`
- [ ] MDX page created at `apps/docs/content/react/components/(overlays)/dropdown-menu.mdx`
- [ ] Storybook stories created using `@storybook/react-vite`
- [ ] Builds (`@ideasui/theme`, `@ideasui/dropdown-menu`, `@ideasui/styles`, `@ideasui/react`), `eslint --max-warnings=0`, typecheck, and `vitest-axe` pass cleanly
