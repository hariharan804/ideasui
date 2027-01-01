# @ideasui/react

The main entry point for the **IdeasUI** component library — a collection of high-performance, accessible UI components built with **Tailwind CSS v4** and **React Aria**.

[![NPM Version](https://img.shields.io/npm/v/@ideasui/react.svg)](https://www.npmjs.com/package/@ideasui/react)
[![License](https://img.shields.io/npm/l/@ideasui/react.svg)](https://github.com/ideas2logic-lab/ideasui/blob/master/LICENSE)

📚 **[Official Documentation & Live Demos →](https://ideasui.com)**

## Why IdeasUI?

IdeasUI is designed for developers who need premium, accessible components with zero runtime overhead. By leveraging Tailwind CSS v4 and React Aria, we provide a foundation that is both extremely fast and natively accessible.

- 🚀 **Performance** — Zero-runtime CSS-in-JS.
- ♿ **Accessible** — W3C/WAI-ARIA compliant out of the box.
- 🎨 **Modern Aesthetics** — Premium designs with OKLCH color support.
- 🌗 **Dark Mode** — Native support with adaptive design tokens.

## Installation

```bash
npm install @ideasui/react
# or
pnpm add @ideasui/react
```

## Quick Start

```tsx
import { Button, ThemeProvider, ThemeScript } from '@ideasui/react';

// 1. Add ThemeScript to your head (prevents FOUC)
// 2. Wrap your app with ThemeProvider

function App() {
  return (
    <ThemeProvider>
      <Button variant="solid" color="primary">
        Welcome to IdeasUI
      </Button>
    </ThemeProvider>
  );
}
```

## What's Included?

This package is the master barrel bundle that re-exports all **43 component packages**, core primitives, theming, and utilities:

- **Core & Utilities:** `@ideasui/theme`, `@ideasui/overlay`, `@ideasui/utils`
- **Buttons:** `@ideasui/button` (`Button`, `ButtonGroup`)
- **Forms & Inputs:** `@ideasui/input-field` (`InputField`, `Textarea`), `@ideasui/checkbox`, `@ideasui/radio`, `@ideasui/switch`, `@ideasui/select`, `@ideasui/date-picker`, `@ideasui/date-range-picker`, `@ideasui/time-picker`, `@ideasui/time-clock-picker`, `@ideasui/file-upload`
- **Typography & Layout:** `@ideasui/text`, `@ideasui/link`, `@ideasui/box`, `@ideasui/stack`, `@ideasui/grid`, `@ideasui/card`
- **Media & Data Display:** `@ideasui/image`, `@ideasui/avatar`, `@ideasui/divider`, `@ideasui/chip`, `@ideasui/badge`, `@ideasui/table`, `@ideasui/calendar`, `@ideasui/range-calendar`, `@ideasui/time-clock`, `@ideasui/empty-state`
- **Feedback:** `@ideasui/alert`, `@ideasui/progress-bar`, `@ideasui/skeleton`, `@ideasui/spinner`
- **Navigation:** `@ideasui/tabs`, `@ideasui/breadcrumb`, `@ideasui/accordion`, `@ideasui/pagination`, `@ideasui/sidebar`, `@ideasui/stepper`
- **Overlays:** `@ideasui/modal`, `@ideasui/drawer`, `@ideasui/toast`, `@ideasui/dropdown-menu`, `@ideasui/tooltip`, `@ideasui/popover`

## Documentation

For full documentation and component API references, visit [ideasui.com](https://ideasui.com).

## License

MIT © [IdeasUI](https://ideasui.com)
