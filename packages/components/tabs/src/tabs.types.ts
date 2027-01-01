import type { CSSProperties, ReactNode } from 'react';
import type {
  Key,
  TabListProps as AriaTabListProps,
  TabPanelProps as AriaTabPanelProps,
  TabProps as AriaTabProps,
  TabsProps as AriaTabsProps,
} from 'react-aria-components';

/** Visual style variants for Tabs. */
export type TabsVariant = 'solid' | 'underline' | 'bordered' | 'light';

/** Semantic color schemes for active tab indicator. */
export type TabsColor = 'primary' | 'neutral' | 'success' | 'warning' | 'danger';

/** Size scale controlling tab padding and typography. */
export type TabsSize = 'sm' | 'md' | 'lg';

/** Axis layout orientation for Tabs. */
export type TabsOrientation = 'horizontal' | 'vertical';

/** Slot class name overrides for Tabs. */
export interface TabsClassNames {
  readonly base?: string;
  readonly list?: string;
  readonly tab?: string;
  readonly indicator?: string;
  readonly panel?: string;
}

/** Additional props forwarded to internal Tabs shorthand slots. */
export interface TabsSlotProps {
  readonly list?: TabListProps;
  readonly tab?: Partial<TabProps>;
  readonly panel?: Partial<TabPanelProps>;
}

type OmittedAriaProps = 'className' | 'style' | 'children';

/** Shorthand configuration for a Tab item when using `items` prop on `Tabs`. */
export interface TabItemConfig {
  /** Unique identifier pairing the tab trigger and panel. */
  readonly id: Key;
  /** Tab trigger label content. */
  readonly label: ReactNode;
  /** Panel body content rendered when this tab is selected. */
  readonly content: ReactNode;
  /** Optional leading icon or element. */
  readonly startContent?: ReactNode;
  /** Optional trailing icon, badge, or count. */
  readonly endContent?: ReactNode;
  /** Disables this individual tab. */
  readonly isDisabled?: boolean;
}

/** Props for the root Tabs component. */
export interface TabsProps extends Omit<AriaTabsProps, OmittedAriaProps> {
  /** Shorthand item configs — renders `TabList`, `Tab`, and `TabPanel` automatically. */
  readonly items?: readonly TabItemConfig[];
  /** Accessible label forwarded to `TabList` when using shorthand `items`. */
  readonly 'aria-label'?: string;
  /** Visual style variant. @default 'solid' */
  readonly variant?: TabsVariant;
  /** Semantic color scheme for the active tab state. @default 'primary' */
  readonly color?: TabsColor;
  /** Size scale. @default 'md' */
  readonly size?: TabsSize;
  /** Layout orientation. @default 'horizontal' */
  readonly orientation?: TabsOrientation;
  /** Stretches tabs equally across the full container width. @default false */
  readonly fullWidth?: boolean;
  /** Slot class name overrides. */
  readonly classNames?: TabsClassNames;
  /** Additional props forwarded to internal shorthand slots (`list`, `tab`, `panel`). */
  readonly slotProps?: TabsSlotProps;
  /** Custom class names merged onto the root element. */
  readonly className?: string;
  /** Inline style overrides for the root element. */
  readonly style?: CSSProperties;
  /** Tabs content (`TabList` and `TabPanel` elements). */
  readonly children?: ReactNode;
}

/** Props for the TabList container. */
export interface TabListProps<T extends object = object> extends Omit<
  AriaTabListProps<T>,
  'className' | 'style'
> {
  /** Custom class names merged onto the tab list. */
  readonly className?: string;
  /** Inline style overrides. */
  readonly style?: CSSProperties;
}

/** Props for an individual Tab trigger. */
export interface TabProps extends Omit<AriaTabProps, OmittedAriaProps> {
  /** Unique identifier matching its paired `TabPanel`. */
  readonly id: Key;
  /** Optional leading icon or element. */
  readonly startContent?: ReactNode;
  /** Optional trailing icon, badge, or count. */
  readonly endContent?: ReactNode;
  /** Custom class names merged onto the tab button. */
  readonly className?: string;
  /** Inline style overrides. */
  readonly style?: CSSProperties;
  /** Tab label content. */
  readonly children?: ReactNode;
}

/** Props for a TabPanel content region. */
export interface TabPanelProps extends Omit<AriaTabPanelProps, OmittedAriaProps> {
  /** Unique identifier matching its paired `Tab`. */
  readonly id: Key;
  /** Custom class names merged onto the panel. */
  readonly className?: string;
  /** Inline style overrides. */
  readonly style?: CSSProperties;
  /** Panel content. */
  readonly children?: ReactNode;
}
