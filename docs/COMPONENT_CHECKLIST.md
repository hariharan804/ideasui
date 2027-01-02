# IdeasUI Component Lifecycle Checklist

A comprehensive, step-by-step checklist for creating, developing, testing, documenting, and building components in the IdeasUI monorepo.

---

## 1. 🚀 Creation Phase

- [ ] **Execute Plop Generator** (or scaffold manually matching `packages/components/button/`):
  ```bash
  pnpm run create
  ```
  Select `component` and enter the kebab-case name (e.g., `input-field` or `accordion`).
- [ ] **Verify Directory Structure**:
      Ensure the new package exists at `packages/components/<name>/` with:
  ```text
  packages/components/<name>/
  ├── src/
  │   ├── <name>.tsx          # Main component implementation
  │   ├── <name>.types.ts     # TypeScript interfaces with JSDoc
  │   └── index.ts            # Public barrel exports ('use client';)
  ├── __tests__/
  │   └── <name>.test.tsx     # Vitest + RTL + vitest-axe tests
  ├── stories/
  │   └── <name>.stories.tsx  # Storybook stories (@storybook/react-vite)
  ├── package.json
  ├── tsconfig.json
  └── tsdown.config.ts
  ```
- [ ] **SSR-Safe Entrypoint**:
      Add `'use client';` at the top of `packages/components/<name>/src/index.ts` (handled automatically by `tsdown-config.mjs` `ensureUseClientBanner`).
- [ ] **Workspace Linking & DAG Rules**:
  - Use `"workspace:*"` for internal dependencies (`@ideasui/theme`, `@ideasui/utils`, or primitive components like `@ideasui/link`).
  - Never import another component's internal `src/` path or `@ideasui/react`.
  - Add `"@ideasui/<name>": "workspace:*"` to `packages/core/react/package.json` and run `pnpm install --offline`.

---

## 2. 🎨 Development & Styling Phase

- [ ] **Define Theme Recipe**:
      Create `packages/core/theme/src/recipes/<name>/<name>.ts` using `tv()` from `tailwind-variants`, plus `index.ts`.
      Export it from `packages/core/theme/src/recipes/index.ts`.
- [ ] **Standalone CSS Recipe (`<name>.css`)**:
      Create `packages/core/theme/src/recipes/<name>/<name>.css` wrapped in `@layer components` and import it in `packages/core/theme/src/recipes/index.css`.
  > ⚠️ Do **not** place `@source` directives inside recipe CSS files — keep `@source inline(...)` in top-level CSS (`packages/core/styles/scripts/build-css.js` and `apps/docs/app/globals.css`).
- [ ] **Standalone CSS Compatibility**:
      Verify the component compiles cleanly into `@ideasui/styles/dist/components/<name>.css` for non-Tailwind projects.
- [ ] **Use Semantic OKLCH Tokens**:
      Use ONLY IdeasUI semantic tokens (`bg-primary`, `bg-surface`, `bg-surface-muted`, `text-content-primary`, `border-border-base`, `outline-border-focus`).
  > ⚠️ **Never** hardcode raw Tailwind palette colors (`blue-600`, `gray-100`, `red-500`) or use the `dark:` prefix.
- [ ] **Tailwind v4 Animation & Interaction Gotchas**:
  - Use `data-[focus-visible]:outline-*` (React Aria) instead of native `:focus-visible` to prevent focus-ring flashing on pointer press.
  - Scope hover colors on selectable controls to unselected items (e.g., `not-data-[selected]:hover:text-content-primary`) so hover never overrides selected text colors.
  - Do **not** mix `transform: rotate(...)` with Tailwind v4's `rotate-*` utility on the same element (they stack to `360deg` — use the individual CSS `rotate` property in standalone CSS).
  - Add `[-webkit-tap-highlight-color:transparent]` and respect `@media (prefers-reduced-motion: reduce)`.
  - For animated disclosures/accordions, use `grid-template-rows: 0fr → 1fr` + `opacity` + `visibility` with padding on the inner child inside `min-h-0 overflow-hidden` so closed items take `0px` height with zero extra padding.
  - Default segmented/tab list containers to `w-fit max-w-full` (auto-width) when `fullWidth={false}`.
- [ ] **Integrate React Aria Primitives**:
      Use `react-aria-components` primitives as the accessible base where applicable, and preserve valid HTML5 nesting (e.g., use `<li role="presentation" aria-hidden="true">` inside `<ol>` for breadcrumb separators).
- [ ] **Component Standards (`<name>.tsx`)**:
  - Wrap components in `React.forwardRef` and memoize recipe/context objects with `useMemo`.
  - Set explicit `displayName` in the format `IdeasUI.ComponentName` (e.g., `IdeasUI.Button`).
  - Merge class names using `cn()` from `@ideasui/utils`.
  - Attach `data-slot="<name>"` on every rendered DOM slot and forward `{...rest}` attributes.
  - Keep functions concise (max 50 lines, cognitive complexity ≤ 15).
- [ ] **Compound + Shorthand APIs**:
  - For multi-part components, attach dot-notation sub-components (`Component.Sub = SubComponent`) **and** export standalone named sub-components (`SubComponent`).
  - Provide **Single Component (Shorthand)** props where appropriate (`items` for `Accordion`/`Tabs`/`Breadcrumb`; `title`/`description`/`header`/`footer` for `Card`).
  - **Support `classNames` & `slotProps` on Shorthand Components:** Expose `classNames` and `slotProps` so consumers can customize any internal slot (props, `aria-*`, `data-*`, event handlers, `className`) without switching to compound mode.
    - Always spread `{...slotProps?.<slot>}` **before** `className={cn(styles.<slot>(), classNames?.<slot>, slotProps?.<slot>?.className, className)}` so `slotProps.<slot>.className` merges cleanly instead of overwriting recipe styles.
    - Always compose event handlers (e.g., call `slotProps?.<slot>?.onClick?.(event)` before `onClick?.(event)` and respect `event.defaultPrevented`).
- [ ] **Monorepo Barrel Exports**:
  - Export public API and types from `packages/components/<name>/src/index.ts`.
  - Re-export the package from `packages/core/react/src/index.ts`.

---

## 3. 🧪 Testing & Quality Phase

- [ ] **Write Unit Tests (`__tests__/<name>.test.tsx`)**:
  - Import `@testing-library/jest-dom` and `expectAccessible` from `@ideasui/utils/test`.
  - Verify `displayName`, compound dot-notation references, and context error guards.
  - Test all variants, sizes, colors, states, and shorthand props.
  - Test `ref` forwarding and `data-slot` attributes.
  - Test keyboard navigation (`Enter`, `Space`, arrow keys) and disabled item skipping.
  - Avoid raw `container.querySelector` in favor of accessible Testing Library queries (`getByRole`, `within`).
- [ ] **Automated Accessibility Audit**:
      Include `await expectAccessible(container)` using `vitest-axe` with **zero violations**.
- [ ] **Run Lint, Typecheck & Tests**:
  ```bash
  pnpm exec eslint --max-warnings=0 packages/components/<name> packages/core/theme/src/recipes/<name>
  pnpm --filter @ideasui/<name> typecheck
  pnpm --filter @ideasui/docs typecheck
  pnpm vitest run packages/components/<name>/__tests__/<name>.test.tsx
  ```

---

## 4. 📚 Documentation & Showcase Phase

- [ ] **Register in Sidebar Navigation**:
      Add `(category)/<name>` under the right section divider in `apps/docs/content/react/components/meta.json`.
- [ ] **Update Components Index**:
      Remove the component from the **Coming Soon** list in `apps/docs/content/react/components/index.mdx`.
- [ ] **Register in Components Registry**:
      Add `componentsMap.<key>` and `componentRelationships.<key>` (at least 3 related components) in `apps/docs/components-registry.ts`.
- [ ] **Add Thumbnail Preview**:
      Add an explicit `case '<name>':` preview in `apps/docs/components/mdx/thumbnail-previews.tsx`.
- [ ] **Register BEM Reference**:
      Add all BEM classes and modifiers to `apps/docs/lib/docs/components-bem.ts`.
- [ ] **Register API Reference**:
      Add complete prop metadata for the root component and **all sub-components** (including shorthand props) to `apps/docs/lib/docs/components-props.ts` — verify zero duplicate keys.
      _(Or configure `scripts/props-extractor/props-extractor.config.mjs` and run `pnpm extract:props`.)_
- [ ] **Build Showcase Previews (`apps/docs/showcase/<name>/`)**:
  - Add demos covering default, **Single Component (Shorthand)**, variants, colors, sizes, states, icons, controlled mode, and real-world compositions.
  - Import components and types from `@ideasui/react` (never direct `@ideasui/<name>` imports inside `apps/docs`).
  - Dogfood existing IdeasUI components (`Card`, `Chip`, `Button`, `Switch`, `Text`) — use `<Chip>` for inline pills (not floating `<Badge>`).
  - Export demos from `apps/docs/showcase/<name>/index.ts` and register them in `apps/docs/showcase/index.ts`.
- [ ] **Generate Minimal Package `README.md` (npm → Docs Traffic)**:
      Keep npm package READMEs concise so visitors navigate to the docs site for full demos, variants, and API references. URLs come from the shared `site.config.json` (`docsBaseUrl`, `componentsDocsPath`, `storybookBaseUrl`).
  ```bash
  node scripts/generate-readme.mjs <name>
  # Or sync all components after updating site.config.json:
  node scripts/generate-readme.mjs --all
  ```
- [ ] **Create Docs MDX Page (`apps/docs/content/react/components/(category)/<name>.mdx`)**:
  - Frontmatter (`title`, `description`, `category`, `links`).
  - `<QuickNav items={...} />` matching every `##` heading.
  - `<InstallTabs pkg="@ideasui/<name>" />` and Import examples (compound + named exports).
  - `<Preview name="<name>-<demo>" />` embeds (never inline JSX components directly in MDX prose).
  - `## Accessibility` section.
  - `## Standalone CSS` with `<StandaloneCSS componentName="<name>" />` and `### BEM CSS Classes` with `<BEMReferenceViewer componentName="<camelCase>" />`.
  - `## API Reference` with `<APIReferenceViewer componentName="<camelCase>" />`.

---

## 5. 🎨 Storybook & Build Phase

- [ ] **Create Storybook Stories (`stories/<name>.stories.tsx`)**:
      Import `Meta, StoryObj` from `@storybook/react-vite` and cover default, variants, sizes, colors, and interactive states.
- [ ] **Run Storybook Server**:
  ```bash
  pnpm run storybook
  ```
- [ ] **Monorepo & Styles Build**:
      Compile theme, component, standalone CSS, and master barrel packages:
  ```bash
  pnpm --filter @ideasui/theme build
  pnpm --filter @ideasui/<name> build
  pnpm --filter @ideasui/styles build
  pnpm --filter @ideasui/react build
  ```
  Verify that `packages/core/styles/dist/components/<name>.css` is generated cleanly.
- [ ] **Version & Changeset**:
  ```bash
  pnpm changeset
  ```
