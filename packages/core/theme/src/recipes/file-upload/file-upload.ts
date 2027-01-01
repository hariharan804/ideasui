import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

export const fileUpload = tv({
  slots: {
    base: ['ideasui-file-upload', 'flex w-full flex-col gap-2'],
    label: [
      'ideasui-file-upload__label',
      'text-content-primary inline-flex items-center gap-1 text-sm font-medium leading-none',
    ],
    dropzone: [
      'ideasui-file-upload__dropzone',
      'border-border-base bg-surface-subtle/50 text-content-secondary',
      'relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed text-center',
      'transition-colors duration-200 motion-reduce:transition-none',
      'hover:border-border-focus hover:bg-primary-subtle/30',
      'data-[drag-active=true]:border-primary data-[drag-active=true]:bg-primary-subtle/50',
      'data-[invalid=true]:border-border-danger data-[invalid=true]:bg-danger-subtle/30',
      'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50',
      'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-2',
    ],
    trigger: [
      'ideasui-file-upload__trigger',
      'border-border-base bg-surface text-content-primary',
      'inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border font-medium shadow-xs',
      'transition-colors duration-150 motion-reduce:transition-none',
      'hover:bg-surface-muted',
      'disabled:pointer-events-none disabled:opacity-50',
      'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-2',
      '[-webkit-tap-highlight-color:transparent]',
    ],
    list: ['ideasui-file-upload__list', 'flex flex-col gap-2'],
    item: [
      'ideasui-file-upload__item',
      'border-border-base bg-surface flex items-center gap-3 rounded-xl border p-2.5 shadow-xs',
    ],
    itemPreview: [
      'ideasui-file-upload__item-preview',
      'bg-surface-subtle text-content-secondary flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg',
    ],
    itemInfo: ['ideasui-file-upload__item-info', 'flex min-w-0 flex-1 flex-col gap-0.5 text-start'],
    itemRemove: [
      'ideasui-file-upload__item-remove',
      'text-content-muted hover:bg-surface-muted hover:text-danger',
      'ms-auto inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors motion-reduce:transition-none',
      'disabled:pointer-events-none disabled:opacity-40',
      'focus-visible:outline-border-focus focus-visible:outline-2 focus-visible:outline-offset-2',
      '[-webkit-tap-highlight-color:transparent]',
    ],
    description: ['ideasui-file-upload__description', 'text-content-muted text-xs leading-relaxed'],
    error: ['ideasui-file-upload__error', 'text-danger text-xs font-medium leading-relaxed'],
  },
  variants: {
    variant: {
      dropzone: {
        base: 'ideasui-file-upload--dropzone',
      },
      button: {
        base: 'ideasui-file-upload--button',
        dropzone: 'hidden',
      },
      card: {
        base: 'ideasui-file-upload--card',
        dropzone: 'bg-surface border-solid shadow-xs hover:bg-surface-subtle/60',
      },
      compact: {
        base: 'ideasui-file-upload--compact',
        dropzone: 'flex-row justify-between gap-3 rounded-xl border-solid px-4 py-2.5 text-start',
      },
    },
    size: {
      sm: {
        base: 'ideasui-file-upload--sm',
        dropzone: 'px-4 py-5 text-xs',
        trigger: 'h-8 px-3 text-xs',
        item: 'p-2',
        itemPreview: 'size-8 rounded-md',
      },
      md: {
        base: 'ideasui-file-upload--md',
        dropzone: 'px-6 py-8 text-sm',
        trigger: 'h-9 px-3.5 text-sm',
        item: 'p-2.5',
        itemPreview: 'size-10 rounded-lg',
      },
      lg: {
        base: 'ideasui-file-upload--lg',
        dropzone: 'px-8 py-12 text-sm',
        trigger: 'h-10 px-4 text-sm',
        item: 'p-3',
        itemPreview: 'size-12 rounded-xl',
      },
    },
  },
  defaultVariants: {
    variant: 'dropzone',
    size: 'md',
  },
});

export type FileUploadVariants = VariantProps<typeof fileUpload>;
