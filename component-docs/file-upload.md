# File Upload (Basic) Component — TRD (Technical Reference Document)

## 1. Overview

- **Component:** `FileUpload` + `FileUploadDropzone` + `FileUploadTrigger` + `FileUploadList` + `FileUploadItem` + `FileUploadItemPreview` + `FileUploadItemInfo` + `FileUploadItemRemove` (Compound + Single Component Shorthand)
- **Package:** `@ideasui/file-upload`
- **Directory:** `packages/components/file-upload/`
- **Primary Exports:** `FileUpload`, `FileUploadDropzone`, `FileUploadTrigger`, `FileUploadList`, `FileUploadItem`, `FileUploadItemPreview`, `FileUploadItemInfo`, `FileUploadItemRemove` (plus dot-notation `FileUpload.Dropzone`, `FileUpload.Trigger`, `FileUpload.List`, `FileUpload.Item`, `FileUpload.ItemPreview`, `FileUpload.ItemInfo`, `FileUpload.ItemRemove` and all TypeScript types)
- **Category:** Forms & Inputs
- **Recipe Location:** `packages/core/theme/src/recipes/file-upload/file-upload.ts`
- **Standalone CSS:** `packages/core/theme/src/recipes/file-upload/file-upload.css`

### Purpose

`FileUpload` provides an accessible, customizable drag-and-drop and click-to-browse file selection control with built-in client-side validation (`accept`, `maxSize`, `maxFiles`) and selected file list management. This **Basic** package focuses on clean selection, validation, and preview UX — network upload transport (XHR/fetch/presigned URLs/resumable chunks) is intentionally left to the consumer app so `@ideasui/file-upload` remains framework- and backend-agnostic.

Key Features:

- **Compound + Single Component (Shorthand) APIs** — pass `label`, `description`, `accept`, `multiple`, `maxSize`, `maxFiles`, and `onFilesChange` directly to `<FileUpload />` **or** compose `<FileUpload.Dropzone>`, `<FileUpload.Trigger>`, `<FileUpload.List>`, and `<FileUpload.Item>` manually
- **Drag-and-drop + keyboard browsing** — highlights dropzone cleanly on `dragenter`/`dragover` (`data-drag-active="true"`) and supports `Enter`/`Space` activation
- **Client-side validation** — validates MIME/extension `accept`, `maxSize` (bytes), and `maxFiles`, reporting structured rejections via `onFileReject`
- **Visual variants** — `dropzone` (dashed bordered upload zone, default), `button` (compact trigger button with file list), `card` (elevated surface dropzone), `compact` (inline single-row picker)
- **Size scale** — `sm`, `md` (default), `lg`
- **Form state support** — `isRequired`, `isDisabled`, `isReadOnly`, `isInvalid`, `errorMessage`, `description`, and `label` (matching all IdeasUI form components)
- **Built-in file list** — displays filename, human-readable formatted file size (e.g., `2.4 MB`), optional image thumbnail preview or file-type icon, and accessible remove button
- **Real IdeasUI OKLCH tokens** — `bg-surface`, `bg-surface-subtle`, `bg-primary-subtle`, `border-border-base`, `border-border-focus`, `border-border-danger`, `text-content-primary`, `text-content-secondary`, `text-danger`
- **Logical RTL properties** — `text-start`, `ms-auto`, logical padding for clean mirroring under `dir="rtl"`
- **`'use client'` SSR-safe entrypoint**
- **Zero-violation `vitest-axe` accessibility testing**

---

## 2. Package Architecture & Directory Map

```
packages/components/file-upload/
├── src/
│   ├── file-upload.tsx                ← Root FileUpload + hidden <input type="file"> + shorthand + dot-notation
│   ├── file-upload-dropzone.tsx       ← Drag-and-drop target area
│   ├── file-upload-trigger.tsx        ← Clickable trigger invoking hidden file input
│   ├── file-upload-list.tsx           ← Container listing accepted/selected files
│   ├── file-upload-item.tsx           ← Individual file row wrapper
│   ├── file-upload-item-preview.tsx   ← Thumbnail image (with URL cleanup) or file icon
│   ├── file-upload-item-info.tsx      ← File name + formatted size
│   ├── file-upload-item-remove.tsx    ← Accessible remove button
│   ├── file-upload-utils.ts           ← Pure helpers (formatBytes, validateFiles, matchesAccept)
│   ├── file-upload-context.ts         ← FileUploadContext + required hook
│   ├── file-upload.types.ts           ← Full TypeScript interfaces with JSDoc
│   └── index.ts                       ← 'use client' barrel export
├── __tests__/
│   └── file-upload.test.tsx           ← Vitest + RTL + vitest-axe
├── stories/
│   └── file-upload.stories.tsx        ← Storybook stories (@storybook/react-vite)
├── package.json
├── tsconfig.json
└── tsup.config.ts

packages/core/theme/src/recipes/file-upload/
├── file-upload.ts                     ← Tailwind Variants tv() slot recipe
├── file-upload.css                    ← @layer components standalone BEM CSS
└── index.ts                           ← Recipe barrel export
```

### Dependency Flow

```
@ideasui/file-upload → @ideasui/theme, @ideasui/utils
@ideasui/react       → @ideasui/file-upload (re-export in master barrel)
```

---

## 3. Component Architecture

### Slot Map

| Sub-Component           | `data-slot`                | Default Element | Notes                                                     |
| ----------------------- | -------------------------- | --------------- | --------------------------------------------------------- |
| `FileUpload`            | `file-upload`              | `<div>`         | Root wrapper containing label, hidden input, helper/error |
| `FileUploadDropzone`    | `file-upload-dropzone`     | `<div>`         | Interactive drag target with `data-drag-active`           |
| `FileUploadTrigger`     | `file-upload-trigger`      | `<button>`      | Opens native OS file picker (`type="button"`)             |
| `FileUploadList`        | `file-upload-list`         | `<ul>`          | Semantic list of selected files                           |
| `FileUploadItem`        | `file-upload-item`         | `<li>`          | Single selected file entry                                |
| `FileUploadItemPreview` | `file-upload-item-preview` | `<div>`         | Image thumbnail or SVG file icon                          |
| `FileUploadItemInfo`    | `file-upload-item-info`    | `<div>`         | Filename (truncated) + formatted size (`tabular-nums`)    |
| `FileUploadItemRemove`  | `file-upload-item-remove`  | `<button>`      | Removes file (`aria-label="Remove <filename>"`)           |
| Label                   | `file-upload-label`        | `<label>`       | Linked to hidden `<input type="file">` via `htmlFor`      |
| Description             | `file-upload-description`  | `<p>`           | Helper hint (e.g., `"PNG, JPG up to 5 MB"`)               |
| Error                   | `file-upload-error`        | `<p>`           | Validation error message (`role="alert"`)                 |

### BEM Class Names

- `.ideasui-file-upload`
- `.ideasui-file-upload--dropzone`, `.ideasui-file-upload--button`, `.ideasui-file-upload--card`, `.ideasui-file-upload--compact`
- `.ideasui-file-upload--sm`, `.ideasui-file-upload--md`, `.ideasui-file-upload--lg`
- `.ideasui-file-upload__label`
- `.ideasui-file-upload__dropzone` (`[data-drag-active='true']`, `[data-disabled='true']`, `[data-invalid='true']`)
- `.ideasui-file-upload__trigger`
- `.ideasui-file-upload__list`
- `.ideasui-file-upload__item`
- `.ideasui-file-upload__item-preview`
- `.ideasui-file-upload__item-info`
- `.ideasui-file-upload__item-remove`
- `.ideasui-file-upload__description`
- `.ideasui-file-upload__error`

---

## 4. Component API & Props Specification

### Public API Usage

```tsx
import { FileUpload } from '@ideasui/react';

// 1. Single Component (Shorthand Dropzone)
<FileUpload
  label="Attachments"
  description="PNG, JPG, or PDF up to 5 MB each."
  accept="image/*,.pdf"
  multiple
  maxSize={5 * 1024 * 1024}
  maxFiles={5}
  onFilesChange={(files) => console.log('Accepted:', files)}
  onFileReject={(rejections) => console.warn('Rejected:', rejections)}
/>

// 2. Compact Button Variant
<FileUpload
  variant="button"
  label="Resume"
  accept=".pdf,.doc,.docx"
  onFilesChange={(files) => setResume(files[0] ?? null)}
/>

// 3. Compound API (Full Control)
<FileUpload label="Product images" accept="image/*" multiple>
  <FileUpload.Dropzone>
    <p>Drag and drop images here, or</p>
    <FileUpload.Trigger>Browse files</FileUpload.Trigger>
  </FileUpload.Dropzone>
  <FileUpload.List />
</FileUpload>
```

### TypeScript Definition (`file-upload.types.ts`)

```tsx
import type { ButtonHTMLAttributes, HTMLAttributes, LiHTMLAttributes, ReactNode } from 'react';

/** Visual layout style for the file upload control. */
export type FileUploadVariant = 'dropzone' | 'button' | 'card' | 'compact';

/** Spacing and typography density preset. */
export type FileUploadSize = 'sm' | 'md' | 'lg';

/** Reason code when a selected file fails client-side validation. */
export type FileRejectionReason = 'file-invalid-type' | 'file-too-large' | 'too-many-files';

/** Describes a file rejected during selection or drop validation. */
export interface FileRejection {
  readonly file: File;
  readonly reason: FileRejectionReason;
  readonly message: string;
}

/** Slot class name overrides for FileUpload sub-elements. */
export interface FileUploadClassNames {
  readonly base?: string;
  readonly label?: string;
  readonly dropzone?: string;
  readonly trigger?: string;
  readonly list?: string;
  readonly item?: string;
  readonly itemPreview?: string;
  readonly itemInfo?: string;
  readonly itemRemove?: string;
  readonly description?: string;
  readonly error?: string;
}

/** Props for the root `FileUpload` component. */
export interface FileUploadProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Form field name forwarded to the hidden `<input type="file">`. */
  readonly name?: string;
  /** Visible field label associated with the file input. */
  readonly label?: ReactNode;
  /** Helper text displayed below the label or dropzone. */
  readonly description?: ReactNode;
  /** Validation error message displayed when `isInvalid` is true. */
  readonly errorMessage?: ReactNode;
  /** Visual presentation variant. @default 'dropzone' */
  readonly variant?: FileUploadVariant;
  /** Spacing density preset. @default 'md' */
  readonly size?: FileUploadSize;
  /** Comma-separated MIME types or file extensions (e.g., `'image/*,.pdf'`). */
  readonly accept?: string;
  /** Allows selecting multiple files. @default false */
  readonly multiple?: boolean;
  /** Maximum allowed size per file in bytes. */
  readonly maxSize?: number;
  /** Maximum total number of files accepted when `multiple` is true. */
  readonly maxFiles?: number;
  /** Controlled list of selected files. */
  readonly files?: readonly File[];
  /** Uncontrolled initial list of selected files. */
  readonly defaultFiles?: readonly File[];
  /** Fired when accepted files change (add or remove). */
  readonly onFilesChange?: (files: File[]) => void;
  /** Fired when one or more files fail validation. */
  readonly onFileReject?: (rejections: FileRejection[]) => void;
  /** Shows image thumbnail previews for image files. @default true */
  readonly showPreview?: boolean;
  /** Hides the built-in file list when rendering files externally. @default false */
  readonly hideFileList?: boolean;
  /** Marks the field as required. @default false */
  readonly isRequired?: boolean;
  /** Disables selection, drag-and-drop, and removal. @default false */
  readonly isDisabled?: boolean;
  /** Prevents adding or removing files while keeping them readable. @default false */
  readonly isReadOnly?: boolean;
  /** Displays invalid styling and announces `errorMessage`. @default false */
  readonly isInvalid?: boolean;
  /** Slot class name overrides. */
  readonly classNames?: FileUploadClassNames;
  /** Compound children overriding shorthand layout. */
  readonly children?: ReactNode;
}

/** Props for `FileUploadDropzone`. */
export type FileUploadDropzoneProps = HTMLAttributes<HTMLDivElement>;

/** Props for `FileUploadTrigger`. */
export type FileUploadTriggerProps = ButtonHTMLAttributes<HTMLButtonElement>;

/** Props for `FileUploadList`. */
export interface FileUploadListProps extends HTMLAttributes<HTMLUListElement> {
  /** Optional custom renderer for each file item. */
  readonly children?: ReactNode | ((file: File, index: number) => ReactNode);
}

/** Props for `FileUploadItem`. */
export interface FileUploadItemProps extends LiHTMLAttributes<HTMLLIElement> {
  readonly file: File;
}

/** Props for `FileUploadItemPreview`. */
export interface FileUploadItemPreviewProps extends HTMLAttributes<HTMLDivElement> {
  readonly file: File;
}

/** Props for `FileUploadItemInfo`. */
export interface FileUploadItemInfoProps extends HTMLAttributes<HTMLDivElement> {
  readonly file: File;
}

/** Props for `FileUploadItemRemove`. */
export interface FileUploadItemRemoveProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly file: File;
}
```

### Default Behavior Rules

- **Native input reset:** Reset `input.value = ''` after each `onChange` event so users can remove a file and re-select the exact same file cleanly.
- **Object URL cleanup:** `FileUploadItemPreview` creates preview URLs via `URL.createObjectURL(file)` and always revokes them in `useEffect` cleanup (`URL.revokeObjectURL`) to prevent memory leaks.
- **Duplicate prevention & drag depth:** Track nested `dragenter`/`dragleave` counter so moving over child elements inside the dropzone never flickers `data-drag-active`.
- **Disabled & read-only guard:** Block drag/drop, click-to-browse, and item removal when `isDisabled` or `isReadOnly` is `true`.
- **Pure validation helper:** Extract `matchesAccept`, `formatBytes`, and `validateFiles` into `file-upload-utils.ts` for easy unit testing and minimal component complexity.

---

## 5. Accessibility Requirements (WCAG 2.1 AA)

- Hidden `<input type="file" className="sr-only">` remains properly labeled via `<label htmlFor>` (or `aria-label`) and linked to description/error via `aria-describedby`
- `FileUploadDropzone` and `FileUploadTrigger` are keyboard operable (`Enter` / `Space` opens file dialog) with crisp `data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2 data-[focus-visible]:outline-border-focus`
- Validation error messages render with `role="alert"` and `aria-invalid="true"` on the input
- Each `FileUploadItemRemove` button exposes a descriptive `aria-label={`Remove ${file.name}`}`
- Logical CSS properties ensure full RTL mirroring for preview thumbnails, filename text, and remove buttons
- Must pass `vitest-axe` with **zero violations** (empty, populated with file list, invalid error state, disabled, button variant, and compound API)

---

## 6. Docs Showcases (`apps/docs/showcase/file-upload/`)

| Demo Key                 | File                         | Description                                                   |
| ------------------------ | ---------------------------- | ------------------------------------------------------------- |
| `file-upload-default`    | `file-upload/default.tsx`    | Standard drag-and-drop zone with file list                    |
| `file-upload-variants`   | `file-upload/variants.tsx`   | `dropzone`, `button`, `card`, and `compact`                   |
| `file-upload-sizes`      | `file-upload/sizes.tsx`      | `sm`, `md`, and `lg` presets                                  |
| `file-upload-multiple`   | `file-upload/multiple.tsx`   | Multiple file selection with `maxFiles` and image previews    |
| `file-upload-validation` | `file-upload/validation.tsx` | `accept`, `maxSize`, and rejection feedback using `Alert`     |
| `file-upload-states`     | `file-upload/states.tsx`     | `isRequired`, `isDisabled`, `isReadOnly`, and `isInvalid`     |
| `file-upload-controlled` | `file-upload/controlled.tsx` | Controlled `files` / `onFilesChange` with Clear button        |
| `file-upload-compound`   | `file-upload/compound.tsx`   | Custom compound layout with `Dropzone`, `Trigger`, and `List` |
| `file-upload-rtl`        | `file-upload/rtl.tsx`        | Mandatory RTL layout check with `dir="rtl"` mirroring         |

---

## 7. Definition of Done Checklist

Follow [COMPONENT_CHECKLIST.md](../docs/COMPONENT_CHECKLIST.md):

- [ ] Package created at `packages/components/file-upload/` with `'use client';` in `src/index.ts` and `tsup.config.ts` banner
- [ ] Compound dot-notation + named exports + **Single Component (Shorthand)** (`label`, `description`, `accept`, `multiple`, `maxSize`, `maxFiles`, `onFilesChange`, `onFileReject`)
- [ ] Form state props implemented: `isRequired`, `isDisabled`, `isReadOnly`, `isInvalid`, `errorMessage`
- [ ] Explicit `displayName` set (`IdeasUI.FileUpload`, `IdeasUI.FileUploadDropzone`, `IdeasUI.FileUploadTrigger`, `IdeasUI.FileUploadList`, `IdeasUI.FileUploadItem`, `IdeasUI.FileUploadItemPreview`, `IdeasUI.FileUploadItemInfo`, `IdeasUI.FileUploadItemRemove`)
- [ ] `React.forwardRef` + `useMemo` recipe/context memoization + `data-slot="*"` on every slot
- [ ] Added to `packages/core/react/package.json` + `src/index.ts` and linked via `pnpm install --offline`
- [ ] Recipe & `@layer components` CSS created at `packages/core/theme/src/recipes/file-upload/` and imported in `recipes/index.ts` + `recipes/index.css`
- [ ] Semantic OKLCH tokens only (no raw Tailwind palette colors, no `dark:` prefix) + logical RTL properties
- [ ] Registered in `scripts/props-extractor/props-extractor.config.mjs` and extracted via `pnpm extract:props`
- [ ] Registered in `meta.json`, `components/index.mdx`, `components-registry.ts`, `apps/docs/components/mdx/thumbnails/`, `components-bem.ts`, and `showcase/index.ts`
- [ ] All showcases created in `apps/docs/showcase/file-upload/` including mandatory `rtl.tsx`
- [ ] MDX page created at `apps/docs/content/react/components/(inputs)/file-upload.mdx` with `<QuickNav>`, `<Preview>`, `## Accessibility`, `## Standalone CSS`, `### BEM CSS Classes`, and `<APIReferenceViewer componentName="fileUpload" />`
- [ ] Storybook stories created using `@storybook/react-vite`
- [ ] Builds (`@ideasui/theme`, `@ideasui/file-upload`, `@ideasui/styles`, `@ideasui/react`), `eslint --max-warnings=0`, typecheck, and `vitest-axe` pass cleanly
