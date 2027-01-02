import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * Select recipe — mirrors InputField surface & label variants with OKLCH semantic tokens.
 */
export const select = tv({
  slots: {
    root: 'ideasui-select relative flex w-full flex-col gap-1.5',
    label: [
      'ideasui-select__label text-content-primary text-sm font-medium',
      'data-[disabled]:opacity-50',
    ],
    trigger: [
      'ideasui-select__trigger relative inline-flex w-full cursor-pointer items-center justify-between gap-2 text-left',
      'text-content-primary outline-none select-none [-webkit-tap-highlight-color:transparent]',
      'transition-colors duration-150',
      'data-[focus-visible]:outline-border-focus data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      'data-[invalid]:border-border-danger',
    ],
    value: 'ideasui-select__value flex min-w-0 flex-1 flex-wrap items-center gap-1.5 truncate',
    placeholder: 'text-content-muted truncate',
    startContent:
      'ideasui-select__start-content text-content-secondary inline-flex shrink-0 items-center',
    endContent:
      'ideasui-select__end-content text-content-secondary inline-flex shrink-0 items-center gap-1.5',
    indicator: [
      'ideasui-select__indicator text-content-secondary inline-flex shrink-0 origin-center items-center justify-center',
      'transition-[rotate,transform] duration-200 ease-decelerate will-change-transform motion-reduce:transition-none',
    ],
    popover: 'ideasui-select__popover',
    listbox: 'ideasui-select__listbox flex max-h-80 flex-col gap-0.5 overflow-y-auto outline-none',
    option: [
      'ideasui-select__option text-content-primary relative flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg text-sm outline-none select-none',
      'hover:bg-surface-muted data-[focused]:bg-surface-muted',
      'data-[selected]:text-primary data-[selected]:font-medium',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
    ],
    section: 'ideasui-select__section flex flex-col gap-0.5 py-1',
    sectionHeader:
      'ideasui-select__section-header text-content-muted px-3 py-1 text-xs font-semibold tracking-wide uppercase',
    description: 'ideasui-select__description text-content-muted text-xs',
    errorMessage: 'ideasui-select__error text-danger text-xs font-medium',
  },

  variants: {
    variant: {
      outline: {
        trigger:
          'ideasui-select__trigger--outline border-border-base bg-surface hover:border-border-strong rounded-lg border',
      },
      filled: {
        trigger:
          'ideasui-select__trigger--filled bg-surface-muted hover:bg-surface-subtle rounded-lg border border-transparent',
      },
      flushed: {
        trigger:
          'ideasui-select__trigger--flushed border-border-base rounded-none border-b bg-transparent px-0',
      },
      unstyled: {
        trigger: 'ideasui-select__trigger--unstyled border-none bg-transparent px-0',
      },
      shadow: {
        trigger:
          'ideasui-select__trigger--shadow border-border-base bg-surface rounded-lg border shadow-sm',
      },
    },

    size: {
      sm: {
        trigger: 'min-h-8 px-2.5 py-1.5 text-xs',
        option: 'px-2.5 py-1.5 text-xs',
      },
      md: {
        trigger: 'min-h-10 px-3 py-2 text-sm',
        option: 'px-3 py-2 text-sm',
      },
      lg: {
        trigger: 'min-h-12 px-4 py-2.5 text-base',
        option: 'px-3.5 py-2.5 text-base',
      },
    },

    labelVariant: {
      default: {},
      inside: {
        label: 'text-content-muted text-xs font-medium',
      },
      'inside-fixed': {
        label: 'text-content-muted text-xs font-medium',
      },
      'inside-floating': {
        label: 'text-content-muted text-xs font-medium',
      },
      floating: {
        label: 'text-content-muted text-xs font-medium',
      },
    },

    isOpen: {
      true: {
        indicator: 'rotate-180',
      },
    },

    isInvalid: {
      true: {
        trigger: 'border-border-danger data-[focus-visible]:outline-border-danger',
      },
    },

    isDisabled: {
      true: {
        trigger: 'pointer-events-none opacity-50',
        label: 'opacity-50',
      },
    },
  },

  defaultVariants: {
    variant: 'outline',
    size: 'md',
    labelVariant: 'default',
    isOpen: false,
    isInvalid: false,
    isDisabled: false,
  },
});

export type SelectVariants = VariantProps<typeof select>;
export type SelectSlots = keyof ReturnType<typeof select>;
export type SelectReturnType = ReturnType<typeof select>;
