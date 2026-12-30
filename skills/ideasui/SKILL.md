---
name: ideasui
description: >-
  Build React UIs using the IdeasUI component library (@ideasui/react,
  @ideasui/theme, @ideasui/styles, or individual @ideasui/<component> packages).
  Use when installing IdeasUI, scaffolding accessible UI with Tailwind CSS v4
  and React Aria, configuring light/dark themes with OKLCH design tokens,
  customizing slots via classNames/slotProps, or looking up IdeasUI components
  and documentation.
---

# IdeasUI Consumer Guide

Build accessible, theme-aware React 19 interfaces with **IdeasUI** (Tailwind CSS v4, React Aria Components, and OKLCH design tokens).

## 1. Install Packages

**Full bundle (recommended):**

```bash
npm install @ideasui/react @ideasui/theme
# or: pnpm add @ideasui/react @ideasui/theme
```

**Individual component packages (smaller bundle):**

```bash
npm install @ideasui/button @ideasui/theme
```

**Without Tailwind CSS:**

```bash
npm install @ideasui/react @ideasui/styles
```

See [references/components.md](./references/components.md) for the full catalog of all 45 documented components and their package names.

## 2. Configure Styles & Dark Mode

### Tailwind CSS v4 (Recommended)

Add both imports to your global stylesheet (`app/globals.css` or `src/index.css`):

```css
@import 'tailwindcss';
@import '@ideasui/theme/index.css';
```

### Standalone CSS (No Tailwind)

Import pre-compiled styles once in your app entry point (`src/main.tsx`):

```tsx
import '@ideasui/styles/base.css';
import '@ideasui/styles/styles.css';
```

### Next.js / SSR Theme Provider (No Flicker)

```tsx
import { Toaster } from '@ideasui/react';
import { ThemeProvider, ThemeScript } from '@ideasui/theme';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript defaultTheme="light" />
      </head>
      <body>
        <ThemeProvider defaultTheme="system">
          {children}
          <Toaster closeButton richColors position="bottom-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
```

Use `useTheme()` from `@ideasui/theme` — it returns `{ theme, resolved, themes, systemThemes, setTheme }`. Read `resolved` (not `resolvedTheme`) to check the active `'light' | 'dark'` mode.

See [references/theming.md](./references/theming.md) for semantic token classes and custom brand OKLCH overrides.

## 3. Core Implementation Rules

1. **Semantic tokens only — never raw palette colors or `dark:` modifiers.**
   - Use `bg-background`, `bg-surface`, `bg-surface-subtle`, `bg-surface-muted`, `bg-primary`, `text-on-primary`, `text-content-primary`, `text-content-secondary`, `border-border-base`.
   - Do **not** use `bg-gray-50`, `text-blue-600`, `dark:bg-zinc-900`, etc. Semantic tokens automatically adapt to light, dark, and custom brand themes.
2. **Use React Aria prop conventions.**
   - Actions: `onPress` (not `onClick` on `Button`).
   - States: `isDisabled`, `isRequired`, `isReadOnly`, `isInvalid`, `isSelected`, `isLoading`.
   - Always pass `aria-label` on icon-only buttons/triggers.
3. **Customize sub-elements with `classNames` and `slotProps`.**
   - Every IdeasUI component exposes typed `classNames` and `slotProps` plus `data-slot="*"` attributes for targeting.
   - Example (`InputField` uses `wrapper`, not `inputWrapper`):
     ```tsx
     <InputField
       classNames={{ wrapper: 'rounded-full bg-background' }}
       label="Work email"
       placeholder="name@company.com"
       slotProps={{ input: { 'aria-label': 'Work email' } }}
       type="email"
     />
     ```
4. **Add `'use client';` in Next.js App Router files** that use interactive components, hooks (`useTheme`, `useState`), or event handlers (`onPress`, `onChange`).
5. **Toast notifications:** Mount `<Toaster />` once in the root layout, then call `toast.success(...)`, `toast.info(...)`, `toast.warning(...)`, or `toast.error(...)` from `@ideasui/react`.
6. **Do not invent props or components.** Before using a component you haven't seen in context, check its doc page or raw Markdown source.

## 4. Look Up Live Documentation

- **LLM index:** `https://ideasui.com/llms.txt`
- **Full docs text:** `https://ideasui.com/llms-full.txt`
- **Component docs page:** `https://ideasui.com/react/docs/components/<slug>`
- **Raw Markdown for a doc page:** `https://ideasui.com/api/raw-doc/components/<slug>`
- **Quick start:** `https://ideasui.com/react/docs/start/quick-start`
- **Theming:** `https://ideasui.com/react/docs/start/theming`
- **Design tokens:** `https://ideasui.com/react/docs/start/tokens`

## 5. Quick Example

```tsx
'use client';

import { Button, ButtonGroup, Card, InputField, toast } from '@ideasui/react';

export function InviteCard() {
  return (
    <Card className="bg-surface border-border-base max-w-md rounded-2xl border p-6">
      <h2 className="text-content-primary text-lg font-semibold">Invite teammate</h2>
      <p className="text-content-secondary mt-1 text-sm">Add a collaborator to your workspace.</p>
      <div className="mt-4">
        <InputField label="Email" placeholder="teammate@example.com" type="email" />
      </div>
      <ButtonGroup className="mt-5">
        <Button color="primary" onPress={() => toast.success('Invite sent')}>
          Send invite
        </Button>
        <Button variant="outline">Cancel</Button>
      </ButtonGroup>
    </Card>
  );
}
```
