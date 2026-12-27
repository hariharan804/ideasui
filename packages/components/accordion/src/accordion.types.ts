import type { CSSProperties, ReactNode } from 'react';
import type {
  ButtonProps as AriaButtonProps,
  DisclosureGroupProps as AriaDisclosureGroupProps,
  DisclosurePanelProps as AriaDisclosurePanelProps,
  DisclosureProps as AriaDisclosureProps,
  Key,
} from 'react-aria-components';

/** Visual style variants for Accordion. */
export type AccordionVariant = 'default' | 'bordered' | 'splitted' | 'shadow';

/** Size scale controlling trigger padding and typography. */
export type AccordionSize = 'sm' | 'md' | 'lg';

/** Single or multiple expanded items mode. */
export type AccordionSelectionMode = 'single' | 'multiple';

/** Semantic heading element wrapping the trigger button. */
export type AccordionHeadingLevel = 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

/** Slot class name overrides for Accordion. */
export interface AccordionClassNames {
  readonly base?: string;
  readonly item?: string;
  readonly trigger?: string;
  readonly indicator?: string;
  readonly content?: string;
}

/** Additional props forwarded to internal Accordion shorthand slots. */
export interface AccordionSlotProps {
  readonly item?: Partial<AccordionItemProps>;
  readonly trigger?: AccordionTriggerProps;
  readonly content?: AccordionContentProps;
}

type OmittedAriaProps = 'className' | 'style' | 'children';

/** Shorthand configuration for an Accordion item when using `items` prop. */
export interface AccordionItemConfig {
  /** Unique identifier for this item. */
  readonly id: string;
  /** Header label displayed inside the trigger button. */
  readonly title: ReactNode;
  /** Panel body content revealed when expanded. */
  readonly content: ReactNode;
  /** Semantic heading level wrapping the trigger. @default 'h3' */
  readonly as?: AccordionHeadingLevel;
  /** Optional leading icon or badge element. */
  readonly startContent?: ReactNode;
  /** Custom expand/collapse indicator icon. */
  readonly indicator?: ReactNode;
  /** Hides the indicator icon when `true`. */
  readonly hideIndicator?: boolean;
  /** Disables this specific item. */
  readonly isDisabled?: boolean;
}

/** Props for the root Accordion component. */
export interface AccordionProps extends Omit<
  AriaDisclosureGroupProps,
  OmittedAriaProps | 'allowsMultipleExpanded'
> {
  /** Shorthand item configs — renders `AccordionItem` / `Trigger` / `Content` automatically. */
  readonly items?: readonly AccordionItemConfig[];
  /** Visual style variant. @default 'default' */
  readonly variant?: AccordionVariant;
  /** Size scale controlling padding and typography. @default 'md' */
  readonly size?: AccordionSize;
  /** Whether one or multiple items may be expanded simultaneously. @default 'single' */
  readonly selectionMode?: AccordionSelectionMode;
  /** Controlled set of expanded item IDs. */
  readonly expandedKeys?: Iterable<Key>;
  /** Initial expanded item IDs (uncontrolled). */
  readonly defaultExpandedKeys?: Iterable<Key>;
  /** Callback fired when expanded item IDs change. */
  readonly onExpandedChange?: (keys: Set<Key>) => void;
  /** Disables all items inside the accordion. @default false */
  readonly isDisabled?: boolean;
  /** Removes the default divider between items. @default false */
  readonly hideDividers?: boolean;
  /** Slot class name overrides. */
  readonly classNames?: AccordionClassNames;
  /** Additional props forwarded to internal shorthand slots (`item`, `trigger`, `content`). */
  readonly slotProps?: AccordionSlotProps;
  /** Custom class names merged onto the root container. */
  readonly className?: string;
  /** Inline style overrides for the root element. */
  readonly style?: CSSProperties;
  /** Accordion items (`AccordionItem` elements). */
  readonly children?: ReactNode;
}

/** Props for an individual AccordionItem disclosure. */
export interface AccordionItemProps extends Omit<AriaDisclosureProps, OmittedAriaProps> {
  /** Unique identifier for this item. */
  readonly id: string;
  /** Disables this specific item. @default false */
  readonly isDisabled?: boolean;
  /** Custom class names merged onto the item container. */
  readonly className?: string;
  /** Inline style overrides for the item container. */
  readonly style?: CSSProperties;
  /** Item children (`AccordionTrigger` and `AccordionContent`). */
  readonly children?: ReactNode;
}

/** Props for the interactive AccordionTrigger heading and button. */
export interface AccordionTriggerProps extends Omit<AriaButtonProps, OmittedAriaProps> {
  /** Semantic heading level wrapping the trigger button. @default 'h3' */
  readonly as?: AccordionHeadingLevel;
  /** Optional leading icon or badge element. */
  readonly startContent?: ReactNode;
  /** Custom expand/collapse indicator icon. */
  readonly indicator?: ReactNode;
  /** Hides the indicator icon when `true`. @default false */
  readonly hideIndicator?: boolean;
  /** Custom class names merged onto the trigger button. */
  readonly className?: string;
  /** Inline style overrides for the trigger button. */
  readonly style?: CSSProperties;
  /** Trigger label content. */
  readonly children?: ReactNode;
}

/** Props for the collapsible AccordionContent region panel. */
export interface AccordionContentProps extends Omit<AriaDisclosurePanelProps, OmittedAriaProps> {
  /** Custom class names merged onto the content panel. */
  readonly className?: string;
  /** Inline style overrides for the content panel. */
  readonly style?: CSSProperties;
  /** Panel body content. */
  readonly children?: ReactNode;
}
