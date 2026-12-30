# IdeasUI Theming & Semantic Tokens

## Allowed Semantic Utility Classes

Always prefer these over raw Tailwind colors (`gray-*`, `blue-*`, `red-*`) and never add the `dark:` prefix — semantic tokens resolve automatically for both light and dark modes.

| Category    | Classes                                                                                                                              |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Brand       | `bg-primary`, `text-primary`, `bg-primary-subtle`, `text-on-primary`, `bg-primary-muted`, `text-on-primary-subtle`                   |
| Secondary   | `bg-secondary`, `text-secondary`, `bg-secondary-subtle`, `text-on-secondary`                                                         |
| Tertiary    | `bg-tertiary`, `text-tertiary`, `bg-tertiary-subtle`, `text-on-tertiary`                                                             |
| Status      | `bg-success`, `bg-warning`, `bg-danger`, `bg-info`, `bg-*-subtle`, `text-on-*`                                                       |
| Backgrounds | `bg-background`, `bg-surface`, `bg-surface-subtle`, `bg-surface-muted`, `bg-surface-overlay`                                         |
| Typography  | `text-content-primary`, `text-content-secondary`, `text-content-tertiary`, `text-content-muted`, `text-content-inverse`              |
| Borders     | `border-border`, `border-border-base`, `border-border-subtle`, `border-border-strong`, `border-border-focus`, `border-border-danger` |

## Overriding Brand Colors in OKLCH

IdeasUI CSS custom properties store **bare `L C H` triplets** (do **not** wrap the variable value in `oklch(...)`), because Tailwind v4 wraps them automatically (`oklch(var(--ideasui-color-primary))`):

```css
/* app/globals.css */
@import 'tailwindcss';
@import '@ideasui/theme/index.css';

:root {
  --ideasui-color-primary: 0.46 0.22 272;
  --ideasui-color-on-primary: 1 0 0;
  --ideasui-radius: 0.5rem;
}

.dark,
[data-theme='dark'] {
  --ideasui-color-primary: 0.65 0.22 272;
  --ideasui-color-on-primary: 0.14 0.04 272;
}
```

## Runtime Theme Switching

```tsx
'use client';

import { useTheme } from '@ideasui/theme';

export function ThemeToggle() {
  const { resolved, setTheme } = useTheme();
  const isDark = resolved === 'dark';

  return (
    <button type="button" onClick={() => setTheme(isDark ? 'light' : 'dark')}>
      {isDark ? 'Light mode' : 'Dark mode'}
    </button>
  );
}
```

`useTheme()` returns `{ theme, resolved, themes, systemThemes, setTheme }`.

## Without Tailwind CSS

Install `@ideasui/styles` and import pre-compiled CSS once in your entry file:

```tsx
import '@ideasui/styles/base.css';
import '@ideasui/styles/styles.css';
```
