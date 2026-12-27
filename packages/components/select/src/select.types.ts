import type { OverlayPlacement, OverlayPositionerProps } from '@ideasui/overlay';
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { Key } from 'react-aria-components';

/** Visual style variant mirroring `InputFieldVariant`. */
export type SelectVariant = 'outline' | 'filled' | 'flushed' | 'unstyled' | 'shadow';

/** Label positioning/behavior variant mirroring `InputFieldLabelVariant`. */
export type SelectLabelVariant =
  'default' | 'inside-fixed' | 'inside-floating' | 'floating' | 'inside';

/** Size scale mirroring `InputFieldSize`. */
export type SelectSize = 'sm' | 'md' | 'lg';

/** Single or multiple option selection mode. */
export type SelectSelectionMode = 'single' | 'multiple';

/** Property key or getter function used by `labelScope` and `valueScope`. */
export type SelectScope<T extends object = Record<string, unknown>, R = ReactNode> =
  (keyof T & string) | ((item: T) => R);

/** Default option item shape for shorthand `items`. */
export interface SelectOptionConfig {
  readonly id?: Key;
  readonly label?: ReactNode;
  readonly textValue?: string;
  readonly description?: string;
  readonly startContent?: ReactNode;
  readonly endContent?: ReactNode;
  readonly isDisabled?: boolean;
  readonly [key: string]: unknown;
}

/** Slot class name overrides mirroring `InputFieldClassNames`. */
export interface SelectClassNames {
  readonly root?: string;
  readonly label?: string;
  readonly trigger?: string;
  readonly value?: string;
  readonly startContent?: string;
  readonly endContent?: string;
  readonly indicator?: string;
  readonly popover?: string;
  readonly listbox?: string;
  readonly option?: string;
  readonly section?: string;
  readonly description?: string;
  readonly errorMessage?: string;
}

/** Slot prop overrides mirroring `InputFieldSlotProps`. */
export interface SelectSlotProps {
  readonly root?: HTMLAttributes<HTMLDivElement>;
  readonly popover?: Partial<OverlayPositionerProps>;
}

/** Props for the root Select component (single & multiple, compound & shorthand). */
export interface SelectProps<T extends object = SelectOptionConfig> extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'onChange' | 'defaultValue' | 'id'
> {
  /** Explicit control ID. Overrides auto-generated ID. */
  readonly id?: string;
  /** Form control name for HTML submission. */
  readonly name?: string;
  /** Visual style variant mirroring `InputField`. @default 'outline' */
  readonly variant?: SelectVariant;
  /** Label variant mirroring `InputField`. @default 'default' */
  readonly labelVariant?: SelectLabelVariant;
  /** Size scale mirroring `InputField`. @default 'md' */
  readonly size?: SelectSize;
  /** Single or multiple selection mode. @default 'single' */
  readonly selectionMode?: SelectSelectionMode;
  /** Shorthand field label. */
  readonly label?: ReactNode;
  /** Shorthand placeholder text. @default 'Select an option' */
  readonly placeholder?: string;
  /** Shorthand helper description shown below the trigger. */
  readonly description?: ReactNode;
  /** Shorthand error message shown when `isInvalid` is `true`. */
  readonly errorMessage?: ReactNode;
  /** Shorthand option array rendered inside `SelectPopover > SelectListBox`. */
  readonly items?: readonly T[];
  /** Property key or getter resolving each item's label. @default 'label' */
  readonly labelScope?: SelectScope<T, ReactNode>;
  /** Property key or getter resolving each item's unique value/key. @default 'id' */
  readonly valueScope?: SelectScope<T, Key>;
  /** Controlled selected key (single mode). */
  readonly selectedKey?: Key | null;
  /** Uncontrolled initial selected key (single mode). */
  readonly defaultSelectedKey?: Key;
  /** Fired when selected key changes in single mode. */
  readonly onSelectionChange?: (key: Key | null) => void;
  /** Controlled selected keys (multiple mode). */
  readonly selectedKeys?: Iterable<Key>;
  /** Uncontrolled initial selected keys (multiple mode). */
  readonly defaultSelectedKeys?: Iterable<Key>;
  /** Fired when selected keys change in multiple mode. */
  readonly onSelectedKeysChange?: (keys: Set<Key>) => void;
  /** Maximum visible Chips in multiple mode before showing `+N`. */
  readonly maxVisibleChips?: number;
  /** Disabled option keys skipped by keyboard navigation. */
  readonly disabledKeys?: Iterable<Key>;
  /** Controlled popover open state. */
  readonly isOpen?: boolean;
  /** Default popover open state on mount. @default false */
  readonly defaultOpen?: boolean;
  /** Fired when popover open state changes. */
  readonly onOpenChange?: (isOpen: boolean) => void;
  /** Preferred popover placement. @default 'bottom start' */
  readonly placement?: OverlayPlacement;
  /** Auto-flips to top when bottom space is unavailable. @default true */
  readonly shouldFlip?: boolean;
  /** Disables closing the dropdown with the Escape key. @default false */
  readonly isKeyboardDismissDisabled?: boolean;
  /** Leading adornment rendered inside the trigger. */
  readonly startContent?: ReactNode;
  /** Trailing adornment rendered before the chevron indicator. */
  readonly endContent?: ReactNode;
  /** Disables the select control. @default false */
  readonly isDisabled?: boolean;
  /** Marks the select as read-only. @default false */
  readonly isReadOnly?: boolean;
  /** Marks the select as required. @default false */
  readonly isRequired?: boolean;
  /** Marks the select as invalid. @default false */
  readonly isInvalid?: boolean;
  /** Slot class name overrides. */
  readonly classNames?: SelectClassNames;
  /** Slot prop overrides. */
  readonly slotProps?: SelectSlotProps;
  /** Custom class names merged onto the root container. */
  readonly className?: string;
  /** Inline style overrides. */
  readonly style?: CSSProperties;
  /** Compound children when not using shorthand `items`. */
  readonly children?: ReactNode;
}

/** Props for SelectLabel. */
export interface SelectLabelProps extends HTMLAttributes<HTMLLabelElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for SelectTrigger. */
export interface SelectTriggerProps extends HTMLAttributes<HTMLButtonElement> {
  readonly startContent?: ReactNode;
  readonly endContent?: ReactNode;
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for SelectValue. */
export interface SelectValueProps extends HTMLAttributes<HTMLSpanElement> {
  readonly placeholder?: string;
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for SelectPopover (delegates to `@ideasui/overlay` `OverlayPositioner`). */
export interface SelectPopoverProps extends Partial<OverlayPositionerProps> {
  /** Custom class names merged onto the floating popover surface. */
  readonly className?: string;
}

/** Props for SelectListBox. */
export interface SelectListBoxProps extends HTMLAttributes<HTMLDivElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for SelectOption. */
export interface SelectOptionProps {
  readonly id: Key;
  readonly textValue?: string;
  readonly description?: string;
  readonly startContent?: ReactNode;
  readonly endContent?: ReactNode;
  readonly isDisabled?: boolean;
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for SelectSection. */
export interface SelectSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  readonly title?: ReactNode;
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for SelectDescription. */
export interface SelectDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}

/** Props for SelectError. */
export interface SelectErrorProps extends HTMLAttributes<HTMLParagraphElement> {
  readonly className?: string;
  readonly children?: ReactNode;
}
