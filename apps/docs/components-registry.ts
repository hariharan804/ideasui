/* eslint-disable @typescript-eslint/no-explicit-any */
export interface ComponentInfo {
  name: string;
  title: string;
  description: string;
  href: string;
  category?: string;
  status?: 'new' | 'updated' | 'preview' | 'planned' | 'deprecated' | '';
}

const componentsMap: Record<string, ComponentInfo> = {
  button: {
    category: 'buttons',
    description: 'A versatile button component with multiple variants, sizes, and states',
    href: '/react/docs/components/button',
    name: 'button',
    status: 'updated',
    title: 'Button',
  },
  buttongroup: {
    category: 'buttons',
    description: 'Group multiple buttons together in a horizontal or vertical layout',
    href: '/react/docs/components/button-group',
    name: 'button-group',
    status: '',
    title: 'Button Group',
  },
  checkbox: {
    category: 'inputs',
    description:
      'Accessible checkbox supporting standalone, controlled, custom icons, and grouped usage',
    href: '/react/docs/components/checkbox',
    name: 'checkbox',
    status: '',
    title: 'Checkbox',
  },
  inputfield: {
    category: 'inputs',
    description:
      'Text input field supporting left/right add-ons, helper text, and validation states',
    href: '/react/docs/components/input-field',
    name: 'input-field',
    status: '',
    title: 'Input Field',
  },
  radio: {
    category: 'inputs',
    description: 'Radio button and RadioGroup primitive for single-select choice controls',
    href: '/react/docs/components/radio',
    name: 'radio',
    status: '',
    title: 'Radio',
  },
  switch: {
    category: 'inputs',
    description:
      'Theme-aware toggle switch primitive supporting custom thumb shapes, icons, and labels',
    href: '/react/docs/components/switch',
    name: 'switch',
    status: '',
    title: 'Switch',
  },
  textarea: {
    category: 'inputs',
    description:
      'Multi-line text input field supporting character counter, auto-resize, and validation',
    href: '/react/docs/components/textarea',
    name: 'textarea',
    status: '',
    title: 'Textarea',
  },
  text: {
    category: 'typography',
    description:
      'Polymorphic typography component supporting font sizes, weights, and color tokens',
    href: '/react/docs/components/text',
    name: 'text',
    status: '',
    title: 'Text',
  },
  image: {
    category: 'media',
    description:
      'Framework-agnostic image primitive supporting custom renderers, LQIP blur, skeleton loading, and fallbacks',
    href: '/react/docs/components/image',
    name: 'image',
    status: '',
    title: 'Image',
  },
  avatar: {
    category: 'media',
    description:
      'A compound, accessible identity element representing a user, entity, or resource with image, initials, and icon fallbacks',
    href: '/react/docs/components/avatar',
    name: 'avatar',
    status: '',
    title: 'Avatar',
  },
  divider: {
    category: 'media',
    description:
      'An accessible visual separator for content sections with horizontal and vertical orientations and optional labels',
    href: '/react/docs/components/divider',
    name: 'divider',
    status: '',
    title: 'Divider',
  },
  chip: {
    category: 'media',
    description:
      'Compact interactive element for tags, filters, and selections with avatar, icon, and dismiss support',
    href: '/react/docs/components/chip',
    name: 'chip',
    status: '',
    title: 'Chip',
  },
  badge: {
    category: 'media',
    description:
      'Compact indicator for counts, status labels, dot indicators, and anchored overlays',
    href: '/react/docs/components/badge',
    name: 'badge',
    status: '',
    title: 'Badge',
  },
  box: {
    category: 'layout',
    description:
      'Polymorphic, theme-aware layout primitive mapping spacing, sizing, surface, border, radius, and shadow tokens',
    href: '/react/docs/components/box',
    name: 'box',
    status: '',
    title: 'Box',
  },
  stack: {
    category: 'layout',
    description:
      'One-dimensional flex layout primitive (Stack, HStack, VStack) with gap, alignment, wrapping, and divider injection',
    href: '/react/docs/components/stack',
    name: 'stack',
    status: '',
    title: 'Stack',
  },
  grid: {
    category: 'layout',
    description:
      'Two-dimensional CSS Grid layout primitive (Grid and GridItem) with numeric shorthand, templates, areas, and spanning',
    href: '/react/docs/components/grid',
    name: 'grid',
    status: '',
    title: 'Grid',
  },
  card: {
    category: 'layout',
    description:
      'Compound, theme-aware surface container supporting elevated, outlined, filled, ghost, hoverable, pressable, and linkable modes',
    href: '/react/docs/components/card',
    name: 'card',
    status: '',
    title: 'Card',
  },
  link: {
    category: 'navigation',
    description:
      'Accessible, SEO-ready anchor component with router render prop integration and automatic external link security',
    href: '/react/docs/components/link',
    name: 'link',
    status: '',
    title: 'Link',
  },
  skeleton: {
    category: 'feedback',
    description:
      'Animated shimmer and pulse loading placeholders (Skeleton, SkeletonText, SkeletonAvatar, SkeletonButton)',
    href: '/react/docs/components/skeleton',
    name: 'skeleton',
    status: '',
    title: 'Skeleton',
  },
  spinner: {
    category: 'feedback',
    description:
      'Indeterminate loading indicator with circular, ring, dots, bars, and gradient variants using OKLCH semantic tokens',
    href: '/react/docs/components/spinner',
    name: 'spinner',
    status: 'new',
    title: 'Spinner',
  },
  tabs: {
    category: 'navigation',
    description:
      'Accessible tabbed navigation (Tabs, TabList, Tab, TabPanel) built on React Aria with solid, underline, bordered, and light variants',
    href: '/react/docs/components/tabs',
    name: 'tabs',
    status: '',
    title: 'Tabs',
  },
  breadcrumb: {
    category: 'navigation',
    description:
      'Hierarchical navigation trail (Breadcrumb, BreadcrumbItem, BreadcrumbSeparator, BreadcrumbEllipsis) with router integration and collapse',
    href: '/react/docs/components/breadcrumb',
    name: 'breadcrumb',
    status: '',
    title: 'Breadcrumb',
  },
  accordion: {
    category: 'navigation',
    description:
      'Accessible disclosure accordion (Accordion, AccordionItem, AccordionTrigger, AccordionContent) built on React Aria with single/multiple expansion',
    href: '/react/docs/components/accordion',
    name: 'accordion',
    status: '',
    title: 'Accordion',
  },
  pagination: {
    category: 'navigation',
    description:
      'Accessible page navigation bar with smart range truncation, variants, compact mode, loop controls, and link routing',
    href: '/react/docs/components/pagination',
    name: 'pagination',
    status: '',
    title: 'Pagination',
  },
  sidebar: {
    category: 'navigation',
    description:
      'Collapsible, responsive navigation sidebar shell supporting icon rail and offcanvas collapse, floating/inset variants, and submenus',
    href: '/react/docs/components/sidebar',
    name: 'sidebar',
    status: '',
    title: 'Sidebar',
  },
  select: {
    category: 'inputs',
    description:
      'Accessible single and multiple select component with InputField prop parity, labelScope/valueScope, defaultOpen, and auto-flip overlay positioning',
    href: '/react/docs/components/select',
    name: 'select',
    status: '',
    title: 'Select',
  },
  modal: {
    category: 'overlays',
    description:
      'Accessible dialog modal built on @ideasui/overlay and React Aria with sizes, backdrops, scroll modes, alertdialog, and shorthand props',
    href: '/react/docs/components/modal',
    name: 'modal',
    status: '',
    title: 'Modal',
  },
  dropdownmenu: {
    category: 'overlays',
    description:
      'Accessible contextual dropdown menu built on @ideasui/overlay and React Aria with sections, shortcuts, selection modes, and submenus',
    href: '/react/docs/components/dropdown-menu',
    name: 'dropdown-menu',
    status: '',
    title: 'Dropdown Menu',
  },
  tooltip: {
    category: 'overlays',
    description:
      'Accessible contextual tooltip built on @ideasui/overlay and React Aria with smart flipping, arrows, colors, delays, and compound slots',
    href: '/react/docs/components/tooltip',
    name: 'tooltip',
    status: '',
    title: 'Tooltip',
  },
  popover: {
    category: 'overlays',
    description:
      'Accessible floating popover built on @ideasui/overlay and React Aria with smart flipping, arrows, forms, and compound slots',
    href: '/react/docs/components/popover',
    name: 'popover',
    status: '',
    title: 'Popover',
  },
  table: {
    category: 'data-display',
    description:
      'Accessible, customizable enterprise table with compound and shorthand APIs, framing variants, sticky headers, and empty/loading states',
    href: '/react/docs/components/table',
    name: 'table',
    status: '',
    title: 'Table',
  },
  alert: {
    category: 'feedback',
    description:
      'Accessible inline alert banner with compound and shorthand APIs, semantic statuses, visual variants, actions, and dismiss support',
    href: '/react/docs/components/alert',
    name: 'alert',
    status: '',
    title: 'Alert',
  },
  progressbar: {
    category: 'feedback',
    description:
      'Accessible GPU-accelerated progress bar built on React Aria with determinate/indeterminate modes, striped/animated/gradient variants, and RTL support',
    href: '/react/docs/components/progress-bar',
    name: 'progress-bar',
    status: '',
    title: 'Progress Bar',
  },
  emptystate: {
    category: 'data-display',
    description:
      'Accessible empty state placeholder with compound and shorthand APIs, media variants, custom heading tags, and Table composition',
    href: '/react/docs/components/empty-state',
    name: 'empty-state',
    status: 'new',
    title: 'Empty State',
  },
  drawer: {
    category: 'overlays',
    description:
      'Accessible slide-over drawer overlay built on React Aria with logical start/end/top/bottom placement, sizes, backdrops, and RTL support',
    href: '/react/docs/components/drawer',
    name: 'drawer',
    status: '',
    title: 'Drawer',
  },
  fileupload: {
    category: 'inputs',
    description:
      'Enterprise-grade accessible drag-and-drop file upload with client-side validation, image thumbnail previews, and full form state support',
    href: '/react/docs/components/file-upload',
    name: 'file-upload',
    status: '',
    title: 'File Upload',
  },
  stepper: {
    category: 'navigation',
    description:
      'Accessible multi-step stepper with compound and shorthand APIs, horizontal/vertical layouts, linear mode, and RTL keyboard navigation',
    href: '/react/docs/components/stepper',
    name: 'stepper',
    status: 'new',
    title: 'Stepper',
  },
  toast: {
    category: 'overlays',
    description:
      'Enterprise Sonner-style toast notification system with imperative API, stacking, swipe-to-dismiss, richColors, promises, and multi-toaster support',
    href: '/react/docs/components/toast',
    name: 'toast',
    status: '',
    title: 'Toast',
  },
  datepicker: {
    category: 'inputs',
    description:
      'Enterprise-ready accessible DatePicker powered by @ideasui/date-core with presets, month/year/decade views, custom day rendering, and RTL support',
    href: '/react/docs/components/date-picker',
    name: 'date-picker',
    status: 'new',
    title: 'Date Picker',
  },
  timepicker: {
    category: 'inputs',
    description:
      'Enterprise-ready accessible TimePicker supporting 12h/24h cycles, minute steps, seconds, presets, min/max bounds, and RTL support',
    href: '/react/docs/components/time-picker',
    name: 'time-picker',
    status: 'new',
    title: 'Time Picker',
  },
  calendar: {
    category: 'data-display',
    description:
      'Standalone interactive Calendar powered by @ideasui/date-core with month/week/year/decade views, ISO week numbers, events, custom day rendering, and RTL support',
    href: '/react/docs/components/calendar',
    name: 'calendar',
    status: 'new',
    title: 'Calendar',
  },
  rangecalendar: {
    category: 'data-display',
    description:
      'Standalone multi-month RangeCalendar powered by @ideasui/date-core with live hover preview, span constraints, custom day rendering, and RTL support',
    href: '/react/docs/components/range-calendar',
    name: 'range-calendar',
    status: 'new',
    title: 'Range Calendar',
  },
  daterangepicker: {
    category: 'inputs',
    description:
      'Accessible dual-month DateRangePicker built on @ideasui/range-calendar with presets, span constraints, deferred Apply/Cancel mode, and RTL support',
    href: '/react/docs/components/date-range-picker',
    name: 'date-range-picker',
    status: 'new',
    title: 'Date Range Picker',
  },
  timeclock: {
    category: 'data-display',
    description:
      'Standalone tactile inline analog radial clock face and digital readout supporting 12h/24h dual rings, pointer drag, minute snapping, min/max bounds, and keyboard accessibility',
    href: '/react/docs/components/time-clock',
    name: 'time-clock',
    status: 'new',
    title: 'Time Clock',
  },
  timeclockpicker: {
    category: 'inputs',
    description:
      'Accessible form-field TimeClockPicker wrapping TimeClock inside a floating popover with variants, sizes, clear button, deferred Apply/OK mode, and RTL support',
    href: '/react/docs/components/time-clock-picker',
    name: 'time-clock-picker',
    status: 'new',
    title: 'Time Clock Picker',
  },
};

// Define relationships between components (minimum 3 related components per component)
const componentRelationships: Record<string, string[]> = {
  accordion: ['tabs', 'card', 'divider'],
  alert: ['spinner', 'badge', 'button'],
  avatar: ['image', 'divider', 'text'],
  badge: ['avatar', 'chip', 'button'],
  box: ['stack', 'grid', 'card'],
  breadcrumb: ['link', 'tabs', 'divider'],
  datepicker: ['daterangepicker', 'calendar', 'timepicker'],
  daterangepicker: ['rangecalendar', 'datepicker', 'timepicker'],
  timepicker: ['timeclockpicker', 'datepicker', 'daterangepicker'],
  timeclock: ['timeclockpicker', 'timepicker', 'calendar'],
  timeclockpicker: ['timeclock', 'timepicker', 'datepicker'],
  calendar: ['datepicker', 'rangecalendar', 'timepicker'],
  rangecalendar: ['daterangepicker', 'calendar', 'datepicker'],
  button: ['buttongroup', 'inputfield', 'text'],
  buttongroup: ['button', 'inputfield', 'divider'],
  card: ['box', 'stack', 'grid'],
  checkbox: ['radio', 'switch', 'inputfield'],
  chip: ['badge', 'avatar', 'button'],
  divider: ['text', 'button', 'image'],
  drawer: ['modal', 'popover', 'button'],
  dropdownmenu: ['modal', 'select', 'button'],
  emptystate: ['table', 'card', 'button'],
  fileupload: ['button', 'alert', 'progress-bar'],
  grid: ['box', 'stack', 'card'],
  image: ['avatar', 'divider', 'text'],
  inputfield: ['textarea', 'button', 'checkbox'],
  link: ['text', 'button', 'card'],
  modal: ['button', 'card', 'select'],
  pagination: ['tabs', 'breadcrumb', 'button'],
  popover: ['modal', 'tooltip', 'dropdownmenu'],
  progressbar: ['spinner', 'skeleton', 'alert'],
  radio: ['checkbox', 'switch', 'inputfield'],
  select: ['inputfield', 'checkbox', 'chip'],
  sidebar: ['breadcrumb', 'tabs', 'link'],
  skeleton: ['card', 'avatar', 'text'],
  spinner: ['skeleton', 'button', 'card'],
  stack: ['box', 'grid', 'divider'],
  stepper: ['tabs', 'progress-bar', 'button'],
  switch: ['checkbox', 'radio', 'inputfield'],
  table: ['pagination', 'card', 'chip'],
  tabs: ['link', 'card', 'button'],
  text: ['button', 'divider', 'inputfield'],
  toast: ['alert', 'modal', 'drawer'],
  tooltip: ['modal', 'dropdownmenu', 'button'],
  textarea: ['inputfield', 'button', 'text'],
};

/** All documented components derived from the single registry map. */
export const COMPONENTS_LIST: readonly ComponentInfo[] = Object.values(componentsMap);

/** Single source of truth for the documented component count across the docs site. */
export const COMPONENT_COUNT = COMPONENTS_LIST.length;

/**
 * Get information about a specific component
 */
export function getComponentInfo(componentName: string): ComponentInfo | undefined {
  const normalizedName = componentName.toLowerCase().replaceAll(/[\s_-]/g, '');

  return componentsMap[normalizedName];
}

function fillMissingRelated(
  result: ComponentInfo[],
  normalizedName: string,
  minCount: number,
): void {
  const usedNames = new Set(
    result.map((item) => item.name.toLowerCase().replaceAll(/[\s_-]/g, '')),
  );

  usedNames.add(normalizedName);

  for (const comp of Object.values(componentsMap)) {
    if (result.length >= minCount) {
      return;
    }

    const compKey = comp.name.toLowerCase().replaceAll(/[\s_-]/g, '');

    if (!usedNames.has(compKey)) {
      result.push(comp);
      usedNames.add(compKey);
    }
  }
}

/**
 * Get related components for a specific component (guarantees a minimum of 3 cards)
 */
export function getRelatedComponents(componentName: string, minCount = 3): ComponentInfo[] {
  const normalizedName = componentName.toLowerCase().replaceAll(/[\s_-]/g, '');
  const relationships = componentRelationships[normalizedName] || [];

  const result = relationships
    .map((name) => getComponentInfo(name))
    .filter(Boolean) as ComponentInfo[];

  if (result.length < minCount) {
    fillMissingRelated(result, normalizedName, minCount);
  }

  return result.slice(0, Math.max(minCount, 3));
}
