/* eslint-disable @typescript-eslint/no-explicit-any */
import type { ComponentType } from 'react';

import * as ButtonDemos from './button';
import * as CheckboxDemos from './checkbox';
import * as InputFieldDemos from './input-field';
import * as RadioDemos from './radio';
import * as SwitchDemos from './switch';
import * as TextareaDemos from './textarea';
import * as TextDemos from './text';
import * as ImageDemos from './image';
import * as AvatarDemos from './avatar';
import * as DividerDemos from './divider';
import * as ChipDemos from './chip';
import * as BadgeDemos from './badge';
import * as BoxDemos from './box';
import * as StackDemos from './stack';
import * as GridDemos from './grid';
import * as CardDemos from './card';
import * as LinkDemos from './link';
import * as SkeletonDemos from './skeleton';
import * as TabsDemos from './tabs';
import * as BreadcrumbDemos from './breadcrumb';
import * as AccordionDemos from './accordion';
import * as SelectDemos from './select';
import * as ModalDemos from './modal';
import * as DropdownMenuDemos from './dropdown-menu';
import * as TooltipDemos from './tooltip';
import * as PopoverDemos from './popover';
import * as SpinnerDemos from './spinner';
import * as PaginationDemos from './pagination';
import * as SidebarDemos from './sidebar';
import * as TableDemos from './table';
import * as AlertDemos from './alert';
import * as ProgressBarDemos from './progress-bar';
import * as EmptyStateDemos from './empty-state';
import * as DrawerDemos from './drawer';
import * as FileUploadDemos from './file-upload';
import * as StepperDemos from './stepper';
import * as ToastDemos from './toast';
import * as DatePickerDemos from './date-picker';
import * as TimePickerDemos from './time-picker';
import * as CalendarDemos from './calendar';
import * as RangeCalendarDemos from './range-calendar';
import * as DateRangePickerDemos from './date-range-picker';
import * as TimeClockDemos from './time-clock';
import * as TimeClockPickerDemos from './time-clock-picker';

export type DemoItem = {
  component: ComponentType<any>;
  file?: string;
};

export const demos: Record<string, DemoItem> = {
  // Radio demos
  'radio-basic': {
    component: RadioDemos.Basic,
    file: 'radio/basic.tsx',
  },
  'radio-variants': {
    component: RadioDemos.Variants,
    file: 'radio/variants.tsx',
  },
  'radio-colors': {
    component: RadioDemos.Colors,
    file: 'radio/colors.tsx',
  },
  'radio-sizes': {
    component: RadioDemos.Sizes,
    file: 'radio/sizes.tsx',
  },
  'radio-radius': {
    component: RadioDemos.Radius,
    file: 'radio/radius.tsx',
  },
  'radio-states': {
    component: RadioDemos.States,
    file: 'radio/states.tsx',
  },
  'radio-controlled': {
    component: RadioDemos.Controlled,
    file: 'radio/controlled.tsx',
  },
  'radio-group': {
    component: RadioDemos.Group,
    file: 'radio/group.tsx',
  },
  'radio-group-horizontal': {
    component: RadioDemos.GroupHorizontal,
    file: 'radio/group-horizontal.tsx',
  },
  'radio-custom-icons': {
    component: RadioDemos.CustomIcons,
    file: 'radio/custom-icons.tsx',
  },

  // Checkbox demos
  'checkbox-basic': {
    component: CheckboxDemos.Basic,
    file: 'checkbox/basic.tsx',
  },
  'checkbox-variants': {
    component: CheckboxDemos.Variants,
    file: 'checkbox/variants.tsx',
  },
  'checkbox-colors': {
    component: CheckboxDemos.Colors,
    file: 'checkbox/colors.tsx',
  },
  'checkbox-sizes': {
    component: CheckboxDemos.Sizes,
    file: 'checkbox/sizes.tsx',
  },
  'checkbox-radius': {
    component: CheckboxDemos.Radius,
    file: 'checkbox/radius.tsx',
  },
  'checkbox-states': {
    component: CheckboxDemos.States,
    file: 'checkbox/states.tsx',
  },
  'checkbox-controlled': {
    component: CheckboxDemos.Controlled,
    file: 'checkbox/controlled.tsx',
  },
  'checkbox-group': {
    component: CheckboxDemos.Group,
    file: 'checkbox/group.tsx',
  },
  'checkbox-indeterminate': {
    component: CheckboxDemos.Indeterminate,
    file: 'checkbox/indeterminate.tsx',
  },
  'checkbox-custom-icons': {
    component: CheckboxDemos.CustomIcons,
    file: 'checkbox/custom-icons.tsx',
  },

  // Switch demos
  'switch-basic': {
    component: SwitchDemos.Basic,
    file: 'switch/basic.tsx',
  },
  'switch-variants': {
    component: SwitchDemos.Variants,
    file: 'switch/variants.tsx',
  },
  'switch-thumb-variants': {
    component: SwitchDemos.ThumbVariants,
    file: 'switch/thumb-variants.tsx',
  },
  'switch-thumb-shapes': {
    component: SwitchDemos.ThumbShapes,
    file: 'switch/thumb-shapes.tsx',
  },
  'switch-thumb-sizes': {
    component: SwitchDemos.ThumbSizes,
    file: 'switch/thumb-sizes.tsx',
  },
  'switch-colors': {
    component: SwitchDemos.Colors,
    file: 'switch/colors.tsx',
  },
  'switch-sizes': {
    component: SwitchDemos.Sizes,
    file: 'switch/sizes.tsx',
  },
  'switch-label-placement': {
    component: SwitchDemos.LabelPlacement,
    file: 'switch/label-placement.tsx',
  },
  'switch-track-labels': {
    component: SwitchDemos.TrackLabels,
    file: 'switch/track-labels.tsx',
  },
  'switch-states': {
    component: SwitchDemos.States,
    file: 'switch/states.tsx',
  },
  'switch-controlled': {
    component: SwitchDemos.Controlled,
    file: 'switch/controlled.tsx',
  },
  'switch-group': {
    component: SwitchDemos.Group,
    file: 'switch/group.tsx',
  },
  'switch-custom-icons': {
    component: SwitchDemos.CustomIcons,
    file: 'switch/custom-icons.tsx',
  },
  'switch-customization': {
    component: SwitchDemos.Customization,
    file: 'switch/customization.tsx',
  },
  // Text demos
  'text-basic': {
    component: TextDemos.TextBasic,
    file: 'text/basic.tsx',
  },
  'text-variants': {
    component: TextDemos.TextVariants,
    file: 'text/variants.tsx',
  },
  'text-colors': {
    component: TextDemos.TextColors,
    file: 'text/colors.tsx',
  },
  'text-sizes': {
    component: TextDemos.TextSizes,
    file: 'text/sizes.tsx',
  },
  'text-weights': {
    component: TextDemos.TextWeights,
    file: 'text/weights.tsx',
  },
  'text-polymorphic': {
    component: TextDemos.TextPolymorphic,
    file: 'text/polymorphic.tsx',
  },
  'text-truncation': {
    component: TextDemos.TextTruncation,
    file: 'text/truncation.tsx',
  },

  // Button demos
  'button-basic': {
    component: ButtonDemos.Basic,
    file: 'button/basic.tsx',
  },
  'button-variants': {
    component: ButtonDemos.Variants,
    file: 'button/variants.tsx',
  },
  'button-colors': {
    component: ButtonDemos.Colors,
    file: 'button/colors.tsx',
  },
  'button-sizes': {
    component: ButtonDemos.Sizes,
    file: 'button/sizes.tsx',
  },
  'button-outline-variant': {
    component: ButtonDemos.OutlineVariant,
    file: 'button/outline-variant.tsx',
  },
  'button-disabled': {
    component: ButtonDemos.Disabled,
    file: 'button/disabled.tsx',
  },
  'button-loading': {
    component: ButtonDemos.Loading,
    file: 'button/loading.tsx',
  },
  'button-loading-state': {
    component: ButtonDemos.LoadingState,
    file: 'button/loading-state.tsx',
  },
  'button-with-icons': {
    component: ButtonDemos.WithIcons,
    file: 'button/with-icons.tsx',
  },
  'button-shortcut': {
    component: ButtonDemos.Shortcut,
    file: 'button/shortcut.tsx',
  },
  'button-icon-only': {
    component: ButtonDemos.IconOnly,
    file: 'button/icon-only.tsx',
  },
  'button-social': {
    component: ButtonDemos.Social,
    file: 'button/social.tsx',
  },
  'button-ripple-effect': {
    component: ButtonDemos.RippleEffect,
    file: 'button/ripple-effect.tsx',
  },
  'button-full-width': {
    component: ButtonDemos.FullWidth,
    file: 'button/full-width.tsx',
  },
  'button-custom-variants': {
    component: ButtonDemos.CustomVariants,
    file: 'button/custom-variants.tsx',
  },
  'button-custom-render-function': {
    component: ButtonDemos.CustomRenderFunction,
    file: 'button/custom-render-function.tsx',
  },

  // Button Group demos
  'button-group-basic': {
    component: ButtonDemos.ButtonGroupBasic,
    file: 'button/button-group-basic.tsx',
  },
  'button-group-detached': {
    component: ButtonDemos.ButtonGroupDetached,
    file: 'button/button-group-detached.tsx',
  },
  'button-group-vertical': {
    component: ButtonDemos.ButtonGroupVertical,
    file: 'button/button-group-vertical.tsx',
  },
  'button-group-with-icons': {
    component: ButtonDemos.ButtonGroupWithIcons,
    file: 'button/button-group-with-icons.tsx',
  },
  'button-group-complex': {
    component: ButtonDemos.ButtonGroupComplex,
    file: 'button/button-group-complex.tsx',
  },
  'button-group-variants': {
    component: ButtonDemos.ButtonGroupVariants,
    file: 'button/button-group-variants.tsx',
  },
  'button-group-sizes': {
    component: ButtonDemos.ButtonGroupSizes,
    file: 'button/button-group-sizes.tsx',
  },
  'button-group-full-width': {
    component: ButtonDemos.ButtonGroupFullWidth,
    file: 'button/button-group-full-width.tsx',
  },
  'button-group-disabled': {
    component: ButtonDemos.ButtonGroupDisabled,
    file: 'button/button-group-disabled.tsx',
  },
  'button-group-dividers': {
    component: ButtonDemos.ButtonGroupDividers,
    file: 'button/button-group-dividers.tsx',
  },

  // InputField demos
  'input-field-basic': {
    component: InputFieldDemos.Basic,
    file: 'input-field/basic.tsx',
  },
  'input-field-shorthand': {
    component: InputFieldDemos.ShorthandVsCompound,
    file: 'input-field/shorthand-vs-compound.tsx',
  },
  'input-field-label-variants': {
    component: InputFieldDemos.LabelVariants,
    file: 'input-field/label-variants.tsx',
  },
  'input-field-variants': {
    component: InputFieldDemos.VisualVariants,
    file: 'input-field/variants.tsx',
  },
  'input-field-sizes': {
    component: InputFieldDemos.Sizes,
    file: 'input-field/sizes.tsx',
  },
  'input-field-states': {
    component: InputFieldDemos.States,
    file: 'input-field/states.tsx',
  },
  'input-field-controlled': {
    component: InputFieldDemos.Controlled,
    file: 'input-field/controlled.tsx',
  },
  'input-field-filter': {
    component: InputFieldDemos.InputFilter,
    file: 'input-field/input-filter.tsx',
  },
  'input-field-types': {
    component: InputFieldDemos.InputTypes,
    file: 'input-field/input-types.tsx',
  },
  'input-field-number-buttons': {
    component: InputFieldDemos.InputNumberButtons,
    file: 'input-field/input-number-buttons.tsx',
  },

  // Textarea demos
  'textarea-basic': {
    component: TextareaDemos.Basic,
    file: 'textarea/basic.tsx',
  },
  'textarea-variants': {
    component: TextareaDemos.Variants,
    file: 'textarea/variants.tsx',
  },
  'textarea-sizes': {
    component: TextareaDemos.Sizes,
    file: 'textarea/sizes.tsx',
  },
  'textarea-label-variants': {
    component: TextareaDemos.LabelVariants,
    file: 'textarea/label-variants.tsx',
  },
  'textarea-auto-resize': {
    component: TextareaDemos.AutoResize,
    file: 'textarea/auto-resize.tsx',
  },
  'textarea-character-counter': {
    component: TextareaDemos.CharacterCounter,
    file: 'textarea/character-counter.tsx',
  },
  'textarea-resize': {
    component: TextareaDemos.Resize,
    file: 'textarea/resize.tsx',
  },
  'textarea-states': {
    component: TextareaDemos.States,
    file: 'textarea/states.tsx',
  },
  'textarea-controlled': {
    component: TextareaDemos.Controlled,
    file: 'textarea/controlled.tsx',
  },
  'textarea-compound': {
    component: TextareaDemos.Compound,
    file: 'textarea/compound.tsx',
  },

  // Image demos
  'image-default': {
    component: ImageDemos.Default,
    file: 'image/default.tsx',
  },
  'image-basic': {
    component: ImageDemos.Default,
    file: 'image/default.tsx',
  },
  'image-aspect-ratios': {
    component: ImageDemos.AspectRatios,
    file: 'image/aspect-ratios.tsx',
  },
  'image-object-fit': {
    component: ImageDemos.ObjectFit,
    file: 'image/object-fit.tsx',
  },
  'image-radius': {
    component: ImageDemos.Radius,
    file: 'image/radius.tsx',
  },
  'image-shadow': {
    component: ImageDemos.Shadow,
    file: 'image/shadow.tsx',
  },
  'image-zoomed': {
    component: ImageDemos.Zoomed,
    file: 'image/zoomed.tsx',
  },
  'image-loading-skeleton': {
    component: ImageDemos.LoadingSkeleton,
    file: 'image/loading-skeleton.tsx',
  },
  'image-error-fallback': {
    component: ImageDemos.ErrorFallback,
    file: 'image/error-fallback.tsx',
  },
  // Avatar demos
  'avatar-default': {
    component: AvatarDemos.Default,
    file: 'avatar/default.tsx',
  },
  'avatar-initials': {
    component: AvatarDemos.Initials,
    file: 'avatar/initials.tsx',
  },
  'avatar-variants': {
    component: AvatarDemos.Variants,
    file: 'avatar/variants.tsx',
  },
  'avatar-sizes': {
    component: AvatarDemos.Sizes,
    file: 'avatar/sizes.tsx',
  },
  'avatar-shapes': {
    component: AvatarDemos.Shapes,
    file: 'avatar/shapes.tsx',
  },
  'avatar-bordered': {
    component: AvatarDemos.Bordered,
    file: 'avatar/bordered.tsx',
  },
  'avatar-group': {
    component: AvatarDemos.Group,
    file: 'avatar/group.tsx',
  },
  'avatar-icon-fallback': {
    component: AvatarDemos.IconFallback,
    file: 'avatar/icon-fallback.tsx',
  },
  'avatar-custom-image': {
    component: AvatarDemos.CustomImage,
    file: 'avatar/custom-image.tsx',
  },
  // Divider demos
  'divider-default': {
    component: DividerDemos.DividerDefaultDemo,
    file: 'divider/default.tsx',
  },
  'divider-with-label': {
    component: DividerDemos.DividerWithLabelDemo,
    file: 'divider/with-label.tsx',
  },
  'divider-variants': {
    component: DividerDemos.DividerVariantsDemo,
    file: 'divider/variants.tsx',
  },
  'divider-colors': {
    component: DividerDemos.DividerColorsDemo,
    file: 'divider/colors.tsx',
  },
  'divider-thickness': {
    component: DividerDemos.DividerThicknessDemo,
    file: 'divider/thickness.tsx',
  },
  'divider-layout': {
    component: DividerDemos.DividerLayoutDemo,
    file: 'divider/layout.tsx',
  },
  'divider-vertical': {
    component: DividerDemos.DividerVerticalDemo,
    file: 'divider/vertical.tsx',
  },
  // Chip demos
  'chip-default': {
    component: ChipDemos.Default,
    file: 'chip/default.tsx',
  },
  'chip-variants': {
    component: ChipDemos.Variants,
    file: 'chip/variants.tsx',
  },
  'chip-colors': {
    component: ChipDemos.Colors,
    file: 'chip/colors.tsx',
  },
  'chip-sizes': {
    component: ChipDemos.Sizes,
    file: 'chip/sizes.tsx',
  },
  'chip-modes': {
    component: ChipDemos.Modes,
    file: 'chip/modes.tsx',
  },
  'chip-avatar': {
    component: ChipDemos.Avatar,
    file: 'chip/avatar.tsx',
  },
  'chip-icon': {
    component: ChipDemos.Icon,
    file: 'chip/icon.tsx',
  },
  'chip-dismissible': {
    component: ChipDemos.Dismissible,
    file: 'chip/dismissible.tsx',
  },
  'chip-group': {
    component: ChipDemos.Group,
    file: 'chip/group.tsx',
  },
  'chip-single-select': {
    component: ChipDemos.SingleSelect,
    file: 'chip/single-select.tsx',
  },
  'chip-disabled': {
    component: ChipDemos.Disabled,
    file: 'chip/disabled.tsx',
  },

  // Badge demos
  'badge-default': {
    component: BadgeDemos.Default,
    file: 'badge/default.tsx',
  },
  'badge-variants': {
    component: BadgeDemos.Variants,
    file: 'badge/variants.tsx',
  },
  'badge-colors': {
    component: BadgeDemos.Colors,
    file: 'badge/colors.tsx',
  },
  'badge-sizes': {
    component: BadgeDemos.Sizes,
    file: 'badge/sizes.tsx',
  },
  'badge-dot': {
    component: BadgeDemos.Dot,
    file: 'badge/dot.tsx',
  },
  'badge-max-count': {
    component: BadgeDemos.MaxCount,
    file: 'badge/max-count.tsx',
  },
  'badge-invisible': {
    component: BadgeDemos.Invisible,
    file: 'badge/invisible.tsx',
  },
  'badge-anchored': {
    component: BadgeDemos.Anchored,
    file: 'badge/anchored.tsx',
  },
  'badge-anchor-origin': {
    component: BadgeDemos.AnchorOrigin,
    file: 'badge/anchor-origin.tsx',
  },
  'badge-overlap': {
    component: BadgeDemos.Overlap,
    file: 'badge/overlap.tsx',
  },
  'badge-avatar-status': {
    component: BadgeDemos.AvatarStatus,
    file: 'badge/avatar-status.tsx',
  },
  'badge-notification': {
    component: BadgeDemos.Notification,
    file: 'badge/notification.tsx',
  },

  // Box demos
  'box-default': {
    component: BoxDemos.Default,
    file: 'box/default.tsx',
  },
  'box-surfaces': {
    component: BoxDemos.Surfaces,
    file: 'box/surfaces.tsx',
  },
  'box-spacing': {
    component: BoxDemos.Spacing,
    file: 'box/spacing.tsx',
  },
  'box-border': {
    component: BoxDemos.Border,
    file: 'box/border.tsx',
  },
  'box-radius': {
    component: BoxDemos.Radius,
    file: 'box/radius.tsx',
  },
  'box-shadow': {
    component: BoxDemos.Shadow,
    file: 'box/shadow.tsx',
  },
  'box-flex-layout': {
    component: BoxDemos.FlexLayout,
    file: 'box/flex-layout.tsx',
  },
  'box-grid-layout': {
    component: BoxDemos.GridLayout,
    file: 'box/grid-layout.tsx',
  },
  'box-semantic-html': {
    component: BoxDemos.SemanticHtml,
    file: 'box/semantic-html.tsx',
  },
  'box-card-composition': {
    component: BoxDemos.CardComposition,
    file: 'box/card-composition.tsx',
  },
  'box-overflow': {
    component: BoxDemos.Overflow,
    file: 'box/overflow.tsx',
  },
  'box-states': {
    component: BoxDemos.States,
    file: 'box/states.tsx',
  },

  // Stack demos
  'stack-default': {
    component: StackDemos.Default,
    file: 'stack/default.tsx',
  },
  'stack-with-divider': {
    component: StackDemos.WithDivider,
    file: 'stack/with-divider.tsx',
  },
  'stack-gap-scale': {
    component: StackDemos.GapScale,
    file: 'stack/gap-scale.tsx',
  },
  'stack-align': {
    component: StackDemos.Align,
    file: 'stack/align.tsx',
  },
  'stack-justify': {
    component: StackDemos.Justify,
    file: 'stack/justify.tsx',
  },
  'stack-wrap': {
    component: StackDemos.Wrap,
    file: 'stack/wrap.tsx',
  },
  'stack-nav-bar': {
    component: StackDemos.NavBar,
    file: 'stack/nav-bar.tsx',
  },
  'stack-hero': {
    component: StackDemos.Hero,
    file: 'stack/hero.tsx',
  },

  // Grid demos
  'grid-default': {
    component: GridDemos.Default,
    file: 'grid/default.tsx',
  },
  'grid-equal-columns': {
    component: GridDemos.EqualColumns,
    file: 'grid/equal-columns.tsx',
  },
  'grid-asymmetric': {
    component: GridDemos.Asymmetric,
    file: 'grid/asymmetric.tsx',
  },
  'grid-spanning': {
    component: GridDemos.Spanning,
    file: 'grid/spanning.tsx',
  },
  'grid-auto-fill': {
    component: GridDemos.AutoFill,
    file: 'grid/auto-fill.tsx',
  },
  'grid-named-areas': {
    component: GridDemos.NamedAreas,
    file: 'grid/named-areas.tsx',
  },
  'grid-auto-flow-dense': {
    component: GridDemos.AutoFlowDense,
    file: 'grid/auto-flow-dense.tsx',
  },

  // Card demos
  'card-default': {
    component: CardDemos.Default,
    file: 'card/default.tsx',
  },
  'card-variants': {
    component: CardDemos.Variants,
    file: 'card/variants.tsx',
  },
  'card-colors': {
    component: CardDemos.Colors,
    file: 'card/colors.tsx',
  },
  'card-sizes': {
    component: CardDemos.Sizes,
    file: 'card/sizes.tsx',
  },
  'card-media': {
    component: CardDemos.Media,
    file: 'card/media.tsx',
  },
  'card-pressable': {
    component: CardDemos.Pressable,
    file: 'card/pressable.tsx',
  },
  'card-linkable': {
    component: CardDemos.Linkable,
    file: 'card/linkable.tsx',
  },
  'card-glassmorphism': {
    component: CardDemos.Glassmorphism,
    file: 'card/glassmorphism.tsx',
  },
  'card-shorthand': {
    component: CardDemos.Shorthand,
    file: 'card/shorthand.tsx',
  },

  // Link demos
  'link-default': {
    component: LinkDemos.Default,
    file: 'link/default.tsx',
  },
  'link-variants': {
    component: LinkDemos.Variants,
    file: 'link/variants.tsx',
  },
  'link-colors': {
    component: LinkDemos.Colors,
    file: 'link/colors.tsx',
  },
  'link-sizes': {
    component: LinkDemos.Sizes,
    file: 'link/sizes.tsx',
  },
  'link-external': {
    component: LinkDemos.External,
    file: 'link/external.tsx',
  },
  'link-states': {
    component: LinkDemos.States,
    file: 'link/states.tsx',
  },
  'link-in-copy': {
    component: LinkDemos.InCopy,
    file: 'link/in-copy.tsx',
  },

  // Skeleton demos
  'skeleton-default': {
    component: SkeletonDemos.Default,
    file: 'skeleton/default.tsx',
  },
  'skeleton-animations': {
    component: SkeletonDemos.Animations,
    file: 'skeleton/animations.tsx',
  },
  'skeleton-speed': {
    component: SkeletonDemos.Speed,
    file: 'skeleton/speed.tsx',
  },
  'skeleton-colors-radius': {
    component: SkeletonDemos.ColorsRadius,
    file: 'skeleton/colors-radius.tsx',
  },
  'skeleton-compounds': {
    component: SkeletonDemos.Compounds,
    file: 'skeleton/compounds.tsx',
  },
  'skeleton-card-loading': {
    component: SkeletonDemos.CardLoading,
    file: 'skeleton/card-loading.tsx',
  },
  'skeleton-profile-row': {
    component: SkeletonDemos.ProfileRow,
    file: 'skeleton/profile-row.tsx',
  },
  'skeleton-list-loading': {
    component: SkeletonDemos.ListLoading,
    file: 'skeleton/list-loading.tsx',
  },
  'skeleton-table-loading': {
    component: SkeletonDemos.TableLoading,
    file: 'skeleton/table-loading.tsx',
  },
  'skeleton-dashboard-loading': {
    component: SkeletonDemos.DashboardLoading,
    file: 'skeleton/dashboard-loading.tsx',
  },
  'skeleton-page-header': {
    component: SkeletonDemos.PageHeader,
    file: 'skeleton/page-header.tsx',
  },

  // Tabs demos
  'tabs-default': {
    component: TabsDemos.Default,
    file: 'tabs/default.tsx',
  },
  'tabs-variants': {
    component: TabsDemos.Variants,
    file: 'tabs/variants.tsx',
  },
  'tabs-colors': {
    component: TabsDemos.Colors,
    file: 'tabs/colors.tsx',
  },
  'tabs-sizes': {
    component: TabsDemos.Sizes,
    file: 'tabs/sizes.tsx',
  },
  'tabs-vertical': {
    component: TabsDemos.Vertical,
    file: 'tabs/vertical.tsx',
  },
  'tabs-icons': {
    component: TabsDemos.Icons,
    file: 'tabs/icons.tsx',
  },
  'tabs-controlled': {
    component: TabsDemos.Controlled,
    file: 'tabs/controlled.tsx',
  },
  'tabs-disabled': {
    component: TabsDemos.Disabled,
    file: 'tabs/disabled.tsx',
  },
  'tabs-full-width': {
    component: TabsDemos.FullWidth,
    file: 'tabs/full-width.tsx',
  },
  'tabs-dynamic': {
    component: TabsDemos.Dynamic,
    file: 'tabs/dynamic.tsx',
  },
  'tabs-color-variants': {
    component: TabsDemos.ColorVariants,
    file: 'tabs/color-variants.tsx',
  },
  'tabs-card-composition': {
    component: TabsDemos.CardComposition,
    file: 'tabs/card-composition.tsx',
  },
  'tabs-shorthand': {
    component: TabsDemos.Shorthand,
    file: 'tabs/shorthand.tsx',
  },

  // Breadcrumb demos
  'breadcrumb-default': {
    component: BreadcrumbDemos.Default,
    file: 'breadcrumb/default.tsx',
  },
  'breadcrumb-variants': {
    component: BreadcrumbDemos.Variants,
    file: 'breadcrumb/variants.tsx',
  },
  'breadcrumb-sizes': {
    component: BreadcrumbDemos.Sizes,
    file: 'breadcrumb/sizes.tsx',
  },
  'breadcrumb-separators': {
    component: BreadcrumbDemos.Separators,
    file: 'breadcrumb/separators.tsx',
  },
  'breadcrumb-icons': {
    component: BreadcrumbDemos.Icons,
    file: 'breadcrumb/icons.tsx',
  },
  'breadcrumb-collapsed': {
    component: BreadcrumbDemos.Collapsed,
    file: 'breadcrumb/collapsed.tsx',
  },
  'breadcrumb-disabled': {
    component: BreadcrumbDemos.Disabled,
    file: 'breadcrumb/disabled.tsx',
  },
  'breadcrumb-custom-ellipsis': {
    component: BreadcrumbDemos.CustomEllipsis,
    file: 'breadcrumb/custom-ellipsis.tsx',
  },
  'breadcrumb-router-link': {
    component: BreadcrumbDemos.RouterLink,
    file: 'breadcrumb/router-link.tsx',
  },
  'breadcrumb-page-header': {
    component: BreadcrumbDemos.PageHeader,
    file: 'breadcrumb/page-header.tsx',
  },
  'breadcrumb-end-content': {
    component: BreadcrumbDemos.EndContent,
    file: 'breadcrumb/end-content.tsx',
  },
  'breadcrumb-shorthand': {
    component: BreadcrumbDemos.Shorthand,
    file: 'breadcrumb/shorthand.tsx',
  },

  // Accordion demos
  'accordion-default': {
    component: AccordionDemos.Default,
    file: 'accordion/default.tsx',
  },
  'accordion-variants': {
    component: AccordionDemos.Variants,
    file: 'accordion/variants.tsx',
  },
  'accordion-multiple': {
    component: AccordionDemos.Multiple,
    file: 'accordion/multiple.tsx',
  },
  'accordion-sizes': {
    component: AccordionDemos.Sizes,
    file: 'accordion/sizes.tsx',
  },
  'accordion-icons': {
    component: AccordionDemos.Icons,
    file: 'accordion/icons.tsx',
  },
  'accordion-controlled': {
    component: AccordionDemos.Controlled,
    file: 'accordion/controlled.tsx',
  },
  'accordion-disabled': {
    component: AccordionDemos.Disabled,
    file: 'accordion/disabled.tsx',
  },
  'accordion-hide-dividers': {
    component: AccordionDemos.HideDividers,
    file: 'accordion/hide-dividers.tsx',
  },
  'accordion-hide-indicator': {
    component: AccordionDemos.HideIndicator,
    file: 'accordion/hide-indicator.tsx',
  },
  'accordion-heading-levels': {
    component: AccordionDemos.HeadingLevels,
    file: 'accordion/heading-levels.tsx',
  },
  'accordion-nested': {
    component: AccordionDemos.Nested,
    file: 'accordion/nested.tsx',
  },
  'accordion-rich-content': {
    component: AccordionDemos.RichContent,
    file: 'accordion/rich-content.tsx',
  },
  'accordion-shorthand': {
    component: AccordionDemos.Shorthand,
    file: 'accordion/shorthand.tsx',
  },

  // Select demos
  'select-default': {
    component: SelectDemos.Default,
    file: 'select/default.tsx',
  },
  'select-shorthand': {
    component: SelectDemos.Shorthand,
    file: 'select/shorthand.tsx',
  },
  'select-multiple': {
    component: SelectDemos.Multiple,
    file: 'select/multiple.tsx',
  },
  'select-scopes': {
    component: SelectDemos.Scopes,
    file: 'select/scopes.tsx',
  },
  'select-variants': {
    component: SelectDemos.Variants,
    file: 'select/variants.tsx',
  },
  'select-sizes': {
    component: SelectDemos.Sizes,
    file: 'select/sizes.tsx',
  },
  'select-states': {
    component: SelectDemos.States,
    file: 'select/states.tsx',
  },
  'select-sections': {
    component: SelectDemos.Sections,
    file: 'select/sections.tsx',
  },
  'select-label-variants': {
    component: SelectDemos.LabelVariants,
    file: 'select/label-variants.tsx',
  },
  'select-placement': {
    component: SelectDemos.Placement,
    file: 'select/placement.tsx',
  },
  'select-icons': {
    component: SelectDemos.Icons,
    file: 'select/icons.tsx',
  },
  'select-controlled': {
    component: SelectDemos.Controlled,
    file: 'select/controlled.tsx',
  },
  'select-in-modal': {
    component: SelectDemos.InModal,
    file: 'select/in-modal.tsx',
  },

  // Modal demos
  'modal-default': {
    component: ModalDemos.Default,
    file: 'modal/default.tsx',
  },
  'modal-shorthand': {
    component: ModalDemos.Shorthand,
    file: 'modal/shorthand.tsx',
  },
  'modal-sizes': {
    component: ModalDemos.Sizes,
    file: 'modal/sizes.tsx',
  },
  'modal-backdrop': {
    component: ModalDemos.Backdrop,
    file: 'modal/backdrop.tsx',
  },
  'modal-placement': {
    component: ModalDemos.Placement,
    file: 'modal/placement.tsx',
  },
  'modal-bottom-sheet': {
    component: ModalDemos.BottomSheet,
    file: 'modal/bottom-sheet.tsx',
  },
  'modal-scroll': {
    component: ModalDemos.Scroll,
    file: 'modal/scroll.tsx',
  },
  'modal-alert': {
    component: ModalDemos.Alert,
    file: 'modal/alert.tsx',
  },
  'modal-form': {
    component: ModalDemos.Form,
    file: 'modal/form.tsx',
  },
  'modal-non-dismissable': {
    component: ModalDemos.NonDismissable,
    file: 'modal/non-dismissable.tsx',
  },

  // DropdownMenu demos
  'dropdown-menu-default': {
    component: DropdownMenuDemos.Default,
    file: 'dropdown-menu/default.tsx',
  },
  'dropdown-menu-shorthand': {
    component: DropdownMenuDemos.Shorthand,
    file: 'dropdown-menu/shorthand.tsx',
  },
  'dropdown-menu-icons-shortcuts': {
    component: DropdownMenuDemos.IconsShortcuts,
    file: 'dropdown-menu/icons-shortcuts.tsx',
  },
  'dropdown-menu-sections': {
    component: DropdownMenuDemos.Sections,
    file: 'dropdown-menu/sections.tsx',
  },
  'dropdown-menu-selection-single': {
    component: DropdownMenuDemos.SelectionSingle,
    file: 'dropdown-menu/selection-single.tsx',
  },
  'dropdown-menu-selection-multi': {
    component: DropdownMenuDemos.SelectionMulti,
    file: 'dropdown-menu/selection-multi.tsx',
  },
  'dropdown-menu-submenu': {
    component: DropdownMenuDemos.Submenu,
    file: 'dropdown-menu/submenu.tsx',
  },
  'dropdown-menu-placement': {
    component: DropdownMenuDemos.Placement,
    file: 'dropdown-menu/placement.tsx',
  },
  'dropdown-menu-sizes': {
    component: DropdownMenuDemos.Sizes,
    file: 'dropdown-menu/sizes.tsx',
  },
  'dropdown-menu-disabled': {
    component: DropdownMenuDemos.Disabled,
    file: 'dropdown-menu/disabled.tsx',
  },
  'dropdown-menu-in-modal': {
    component: DropdownMenuDemos.InModal,
    file: 'dropdown-menu/in-modal.tsx',
  },
  'dropdown-menu-icon-trigger': {
    component: DropdownMenuDemos.IconTrigger,
    file: 'dropdown-menu/icon-trigger.tsx',
  },

  // Tooltip demos
  'tooltip-default': {
    component: TooltipDemos.Default,
    file: 'tooltip/default.tsx',
  },
  'tooltip-compound': {
    component: TooltipDemos.Compound,
    file: 'tooltip/compound.tsx',
  },
  'tooltip-placements': {
    component: TooltipDemos.Placements,
    file: 'tooltip/placements.tsx',
  },
  'tooltip-colors': {
    component: TooltipDemos.Colors,
    file: 'tooltip/colors.tsx',
  },
  'tooltip-sizes': {
    component: TooltipDemos.Sizes,
    file: 'tooltip/sizes.tsx',
  },
  'tooltip-arrow': {
    component: TooltipDemos.Arrow,
    file: 'tooltip/arrow.tsx',
  },
  'tooltip-delays': {
    component: TooltipDemos.Delays,
    file: 'tooltip/delays.tsx',
  },
  'tooltip-controlled': {
    component: TooltipDemos.Controlled,
    file: 'tooltip/controlled.tsx',
  },
  'tooltip-rich-content': {
    component: TooltipDemos.RichContent,
    file: 'tooltip/rich-content.tsx',
  },
  'tooltip-in-modal': {
    component: TooltipDemos.InModal,
    file: 'tooltip/in-modal.tsx',
  },

  // Popover demos
  'popover-default': {
    component: PopoverDemos.Default,
    file: 'popover/default.tsx',
  },
  'popover-shorthand': {
    component: PopoverDemos.Shorthand,
    file: 'popover/shorthand.tsx',
  },
  'popover-placements': {
    component: PopoverDemos.Placements,
    file: 'popover/placements.tsx',
  },
  'popover-arrow': {
    component: PopoverDemos.Arrow,
    file: 'popover/arrow.tsx',
  },
  'popover-sizes': {
    component: PopoverDemos.Sizes,
    file: 'popover/sizes.tsx',
  },
  'popover-form': {
    component: PopoverDemos.Form,
    file: 'popover/form.tsx',
  },
  'popover-controlled': {
    component: PopoverDemos.Controlled,
    file: 'popover/controlled.tsx',
  },
  'popover-dismissable': {
    component: PopoverDemos.Dismissable,
    file: 'popover/dismissable.tsx',
  },
  'popover-in-modal': {
    component: PopoverDemos.InModal,
    file: 'popover/in-modal.tsx',
  },

  // Spinner demos
  'spinner-default': {
    component: SpinnerDemos.Default,
    file: 'spinner/default.tsx',
  },
  'spinner-variants': {
    component: SpinnerDemos.Variants,
    file: 'spinner/variants.tsx',
  },
  'spinner-sizes': {
    component: SpinnerDemos.Sizes,
    file: 'spinner/sizes.tsx',
  },
  'spinner-colors': {
    component: SpinnerDemos.Colors,
    file: 'spinner/colors.tsx',
  },
  'spinner-labels': {
    component: SpinnerDemos.Labels,
    file: 'spinner/labels.tsx',
  },
  'spinner-speeds': {
    component: SpinnerDemos.Speeds,
    file: 'spinner/speeds.tsx',
  },
  'spinner-in-button': {
    component: SpinnerDemos.InButton,
    file: 'spinner/in-button.tsx',
  },
  'spinner-overlay-card': {
    component: SpinnerDemos.OverlayCard,
    file: 'spinner/overlay-card.tsx',
  },
  'spinner-thickness': {
    component: SpinnerDemos.Thickness,
    file: 'spinner/thickness.tsx',
  },
  'spinner-with-description': {
    component: SpinnerDemos.WithDescription,
    file: 'spinner/with-description.tsx',
  },
  'spinner-delay': {
    component: SpinnerDemos.Delay,
    file: 'spinner/delay.tsx',
  },
  'spinner-overlay-wrapper': {
    component: SpinnerDemos.OverlayWrapper,
    file: 'spinner/overlay-wrapper.tsx',
  },
  'spinner-modes': {
    component: SpinnerDemos.Modes,
    file: 'spinner/modes.tsx',
  },
  'spinner-logo-and-text': {
    component: SpinnerDemos.LogoAndText,
    file: 'spinner/logo-and-text.tsx',
  },

  // Pagination demos
  'pagination-default': {
    component: PaginationDemos.Default,
    file: 'pagination/default.tsx',
  },
  'pagination-compound': {
    component: PaginationDemos.Compound,
    file: 'pagination/compound.tsx',
  },
  'pagination-variants': {
    component: PaginationDemos.Variants,
    file: 'pagination/variants.tsx',
  },
  'pagination-colors': {
    component: PaginationDemos.Colors,
    file: 'pagination/colors.tsx',
  },
  'pagination-sizes': {
    component: PaginationDemos.Sizes,
    file: 'pagination/sizes.tsx',
  },
  'pagination-radius': {
    component: PaginationDemos.Radius,
    file: 'pagination/radius.tsx',
  },
  'pagination-controls': {
    component: PaginationDemos.Controls,
    file: 'pagination/controls.tsx',
  },
  'pagination-compact': {
    component: PaginationDemos.Compact,
    file: 'pagination/compact.tsx',
  },
  'pagination-controlled': {
    component: PaginationDemos.Controlled,
    file: 'pagination/controlled.tsx',
  },
  'pagination-disabled': {
    component: PaginationDemos.Disabled,
    file: 'pagination/disabled.tsx',
  },
  'pagination-with-summary': {
    component: PaginationDemos.WithSummary,
    file: 'pagination/with-summary.tsx',
  },
  'pagination-enterprise': {
    component: PaginationDemos.Enterprise,
    file: 'pagination/enterprise.tsx',
  },
  'pagination-layouts': {
    component: PaginationDemos.Layouts,
    file: 'pagination/layouts.tsx',
  },
  'pagination-siblings-boundaries': {
    component: PaginationDemos.SiblingsBoundaries,
    file: 'pagination/siblings-boundaries.tsx',
  },
  'pagination-custom-summary': {
    component: PaginationDemos.CustomSummary,
    file: 'pagination/custom-summary.tsx',
  },
  'pagination-link-routing': {
    component: PaginationDemos.LinkRouting,
    file: 'pagination/link-routing.tsx',
  },
  'pagination-jump-to-page': {
    component: PaginationDemos.JumpToPage,
    file: 'pagination/jump-to-page.tsx',
  },
  'pagination-custom-hook': {
    component: PaginationDemos.CustomHook,
    file: 'pagination/custom-hook.tsx',
  },

  // Sidebar demos
  'sidebar-default': {
    component: SidebarDemos.Default,
    file: 'sidebar/default.tsx',
  },
  'sidebar-shorthand': {
    component: SidebarDemos.Shorthand,
    file: 'sidebar/shorthand.tsx',
  },
  'sidebar-collapsible-icon': {
    component: SidebarDemos.CollapsibleIcon,
    file: 'sidebar/collapsible-icon.tsx',
  },
  'sidebar-offcanvas': {
    component: SidebarDemos.Offcanvas,
    file: 'sidebar/offcanvas.tsx',
  },
  'sidebar-variants': {
    component: SidebarDemos.Variants,
    file: 'sidebar/variants.tsx',
  },
  'sidebar-right': {
    component: SidebarDemos.Right,
    file: 'sidebar/right.tsx',
  },
  'sidebar-submenu': {
    component: SidebarDemos.Submenu,
    file: 'sidebar/submenu.tsx',
  },
  'sidebar-controlled': {
    component: SidebarDemos.Controlled,
    file: 'sidebar/controlled.tsx',
  },

  // RTL showcases
  'accordion-rtl': {
    component: AccordionDemos.Rtl,
    file: 'accordion/rtl.tsx',
  },
  'avatar-rtl': {
    component: AvatarDemos.Rtl,
    file: 'avatar/rtl.tsx',
  },
  'badge-rtl': {
    component: BadgeDemos.Rtl,
    file: 'badge/rtl.tsx',
  },
  'box-rtl': {
    component: BoxDemos.Rtl,
    file: 'box/rtl.tsx',
  },
  'breadcrumb-rtl': {
    component: BreadcrumbDemos.Rtl,
    file: 'breadcrumb/rtl.tsx',
  },
  'button-rtl': {
    component: ButtonDemos.Rtl,
    file: 'button/rtl.tsx',
  },
  'card-rtl': {
    component: CardDemos.Rtl,
    file: 'card/rtl.tsx',
  },
  'checkbox-rtl': {
    component: CheckboxDemos.Rtl,
    file: 'checkbox/rtl.tsx',
  },
  'chip-rtl': {
    component: ChipDemos.Rtl,
    file: 'chip/rtl.tsx',
  },
  'divider-rtl': {
    component: DividerDemos.Rtl,
    file: 'divider/rtl.tsx',
  },
  'dropdown-menu-rtl': {
    component: DropdownMenuDemos.Rtl,
    file: 'dropdown-menu/rtl.tsx',
  },
  'grid-rtl': {
    component: GridDemos.Rtl,
    file: 'grid/rtl.tsx',
  },
  'image-rtl': {
    component: ImageDemos.Rtl,
    file: 'image/rtl.tsx',
  },
  'input-field-rtl': {
    component: InputFieldDemos.Rtl,
    file: 'input-field/rtl.tsx',
  },
  'link-rtl': {
    component: LinkDemos.Rtl,
    file: 'link/rtl.tsx',
  },
  'modal-rtl': {
    component: ModalDemos.Rtl,
    file: 'modal/rtl.tsx',
  },
  'pagination-rtl': {
    component: PaginationDemos.Rtl,
    file: 'pagination/rtl.tsx',
  },
  'popover-rtl': {
    component: PopoverDemos.Rtl,
    file: 'popover/rtl.tsx',
  },
  'radio-rtl': {
    component: RadioDemos.Rtl,
    file: 'radio/rtl.tsx',
  },
  'select-rtl': {
    component: SelectDemos.Rtl,
    file: 'select/rtl.tsx',
  },
  'sidebar-rtl': {
    component: SidebarDemos.Rtl,
    file: 'sidebar/rtl.tsx',
  },
  'skeleton-rtl': {
    component: SkeletonDemos.Rtl,
    file: 'skeleton/rtl.tsx',
  },
  'spinner-rtl': {
    component: SpinnerDemos.Rtl,
    file: 'spinner/rtl.tsx',
  },
  'stack-rtl': {
    component: StackDemos.Rtl,
    file: 'stack/rtl.tsx',
  },
  'switch-rtl': {
    component: SwitchDemos.Rtl,
    file: 'switch/rtl.tsx',
  },
  'tabs-rtl': {
    component: TabsDemos.Rtl,
    file: 'tabs/rtl.tsx',
  },
  'text-rtl': {
    component: TextDemos.Rtl,
    file: 'text/rtl.tsx',
  },
  'tooltip-rtl': {
    component: TooltipDemos.Rtl,
    file: 'tooltip/rtl.tsx',
  },

  // Table demos
  'table-default': {
    component: TableDemos.Default,
    file: 'table/default.tsx',
  },
  'table-shorthand': {
    component: TableDemos.Shorthand,
    file: 'table/shorthand.tsx',
  },
  'table-variants': {
    component: TableDemos.Variants,
    file: 'table/variants.tsx',
  },
  'table-sizes': {
    component: TableDemos.Sizes,
    file: 'table/sizes.tsx',
  },
  'table-hoverable': {
    component: TableDemos.Hoverable,
    file: 'table/hoverable.tsx',
  },
  'table-footer': {
    component: TableDemos.Footer,
    file: 'table/footer.tsx',
  },
  'table-sticky-header': {
    component: TableDemos.StickyHeader,
    file: 'table/sticky-header.tsx',
  },
  'table-empty': {
    component: TableDemos.Empty,
    file: 'table/empty.tsx',
  },
  'table-rich-cells': {
    component: TableDemos.RichCells,
    file: 'table/rich-cells.tsx',
  },
  'table-responsive': {
    component: TableDemos.Responsive,
    file: 'table/responsive.tsx',
  },
  'table-sorting': {
    component: TableDemos.Sorting,
    file: 'table/sorting.tsx',
  },
  'table-selection': {
    component: TableDemos.Selection,
    file: 'table/selection.tsx',
  },
  'table-expandable-rows': {
    component: TableDemos.ExpandableRows,
    file: 'table/expandable-rows.tsx',
  },
  'table-column-resizing': {
    component: TableDemos.ColumnResizing,
    file: 'table/column-resizing.tsx',
  },
  'table-with-pagination': {
    component: TableDemos.WithPagination,
    file: 'table/with-pagination.tsx',
  },
  'table-custom-cells': {
    component: TableDemos.CustomCells,
    file: 'table/custom-cells.tsx',
  },
  'table-pinned-columns': {
    component: TableDemos.PinnedColumns,
    file: 'table/pinned-columns.tsx',
  },
  'table-rtl': {
    component: TableDemos.Rtl,
    file: 'table/rtl.tsx',
  },

  // Alert demos
  'alert-default': {
    component: AlertDemos.Default,
    file: 'alert/default.tsx',
  },
  'alert-statuses': {
    component: AlertDemos.Statuses,
    file: 'alert/statuses.tsx',
  },
  'alert-variants': {
    component: AlertDemos.Variants,
    file: 'alert/variants.tsx',
  },
  'alert-sizes': {
    component: AlertDemos.Sizes,
    file: 'alert/sizes.tsx',
  },
  'alert-radius': {
    component: AlertDemos.Radius,
    file: 'alert/radius.tsx',
  },
  'alert-custom-icon': {
    component: AlertDemos.CustomIcon,
    file: 'alert/custom-icon.tsx',
  },
  'alert-dismissable': {
    component: AlertDemos.Dismissable,
    file: 'alert/dismissable.tsx',
  },
  'alert-with-action': {
    component: AlertDemos.WithAction,
    file: 'alert/with-action.tsx',
  },
  'alert-compound': {
    component: AlertDemos.Compound,
    file: 'alert/compound.tsx',
  },
  'alert-rtl': {
    component: AlertDemos.Rtl,
    file: 'alert/rtl.tsx',
  },

  // ProgressBar demos
  'progress-bar-default': {
    component: ProgressBarDemos.Default,
    file: 'progress-bar/default.tsx',
  },
  'progress-bar-colors': {
    component: ProgressBarDemos.Colors,
    file: 'progress-bar/colors.tsx',
  },
  'progress-bar-sizes': {
    component: ProgressBarDemos.Sizes,
    file: 'progress-bar/sizes.tsx',
  },
  'progress-bar-variants': {
    component: ProgressBarDemos.Variants,
    file: 'progress-bar/variants.tsx',
  },
  'progress-bar-indeterminate': {
    component: ProgressBarDemos.Indeterminate,
    file: 'progress-bar/indeterminate.tsx',
  },
  'progress-bar-value-format': {
    component: ProgressBarDemos.ValueFormat,
    file: 'progress-bar/value-format.tsx',
  },
  'progress-bar-controlled': {
    component: ProgressBarDemos.Controlled,
    file: 'progress-bar/controlled.tsx',
  },
  'progress-bar-compound': {
    component: ProgressBarDemos.Compound,
    file: 'progress-bar/compound.tsx',
  },
  'progress-bar-upload-queue': {
    component: ProgressBarDemos.UploadQueue,
    file: 'progress-bar/upload-queue.tsx',
  },
  'progress-bar-storage-quota': {
    component: ProgressBarDemos.StorageQuota,
    file: 'progress-bar/storage-quota.tsx',
  },
  'progress-bar-onboarding-card': {
    component: ProgressBarDemos.OnboardingCard,
    file: 'progress-bar/onboarding-card.tsx',
  },
  'progress-bar-customization': {
    component: ProgressBarDemos.Customization,
    file: 'progress-bar/customization.tsx',
  },
  'progress-bar-rtl': {
    component: ProgressBarDemos.Rtl,
    file: 'progress-bar/rtl.tsx',
  },

  // EmptyState demos
  'empty-state-default': {
    component: EmptyStateDemos.Default,
    file: 'empty-state/default.tsx',
  },
  'empty-state-variants': {
    component: EmptyStateDemos.Variants,
    file: 'empty-state/variants.tsx',
  },
  'empty-state-sizes': {
    component: EmptyStateDemos.Sizes,
    file: 'empty-state/sizes.tsx',
  },
  'empty-state-media': {
    component: EmptyStateDemos.Media,
    file: 'empty-state/media.tsx',
  },
  'empty-state-actions': {
    component: EmptyStateDemos.Actions,
    file: 'empty-state/actions.tsx',
  },
  'empty-state-in-table': {
    component: EmptyStateDemos.InTable,
    file: 'empty-state/in-table.tsx',
  },
  'empty-state-compound': {
    component: EmptyStateDemos.Compound,
    file: 'empty-state/compound.tsx',
  },
  'empty-state-search-results': {
    component: EmptyStateDemos.SearchResults,
    file: 'empty-state/search-results.tsx',
  },
  'empty-state-error-state': {
    component: EmptyStateDemos.ErrorState,
    file: 'empty-state/error-state.tsx',
  },
  'empty-state-inbox-zero': {
    component: EmptyStateDemos.InboxZero,
    file: 'empty-state/inbox-zero.tsx',
  },
  'empty-state-slot-props': {
    component: EmptyStateDemos.SlotPropsDemo,
    file: 'empty-state/slot-props.tsx',
  },
  'empty-state-rtl': {
    component: EmptyStateDemos.Rtl,
    file: 'empty-state/rtl.tsx',
  },

  // Drawer demos
  'drawer-default': {
    component: DrawerDemos.Default,
    file: 'drawer/default.tsx',
  },
  'drawer-variants': {
    component: DrawerDemos.Variants,
    file: 'drawer/variants.tsx',
  },
  'drawer-placements': {
    component: DrawerDemos.Placements,
    file: 'drawer/placements.tsx',
  },
  'drawer-sizes': {
    component: DrawerDemos.Sizes,
    file: 'drawer/sizes.tsx',
  },
  'drawer-backdrop': {
    component: DrawerDemos.Backdrop,
    file: 'drawer/backdrop.tsx',
  },
  'drawer-dismissable': {
    component: DrawerDemos.Dismissable,
    file: 'drawer/dismissable.tsx',
  },
  'drawer-controlled': {
    component: DrawerDemos.Controlled,
    file: 'drawer/controlled.tsx',
  },
  'drawer-form': {
    component: DrawerDemos.Form,
    file: 'drawer/form.tsx',
  },
  'drawer-scrollable': {
    component: DrawerDemos.Scrollable,
    file: 'drawer/scrollable.tsx',
  },
  'drawer-shopping-cart': {
    component: DrawerDemos.ShoppingCart,
    file: 'drawer/shopping-cart.tsx',
  },
  'drawer-user-profile': {
    component: DrawerDemos.UserProfile,
    file: 'drawer/user-profile.tsx',
  },
  'drawer-notifications': {
    component: DrawerDemos.Notifications,
    file: 'drawer/notifications.tsx',
  },
  'drawer-rtl': {
    component: DrawerDemos.Rtl,
    file: 'drawer/rtl.tsx',
  },

  // FileUpload demos
  'file-upload-default': {
    component: FileUploadDemos.Default,
    file: 'file-upload/default.tsx',
  },
  'file-upload-variants': {
    component: FileUploadDemos.Variants,
    file: 'file-upload/variants.tsx',
  },
  'file-upload-sizes': {
    component: FileUploadDemos.Sizes,
    file: 'file-upload/sizes.tsx',
  },
  'file-upload-multiple': {
    component: FileUploadDemos.Multiple,
    file: 'file-upload/multiple.tsx',
  },
  'file-upload-validation': {
    component: FileUploadDemos.Validation,
    file: 'file-upload/validation.tsx',
  },
  'file-upload-states': {
    component: FileUploadDemos.States,
    file: 'file-upload/states.tsx',
  },
  'file-upload-controlled': {
    component: FileUploadDemos.Controlled,
    file: 'file-upload/controlled.tsx',
  },
  'file-upload-compound': {
    component: FileUploadDemos.Compound,
    file: 'file-upload/compound.tsx',
  },
  'file-upload-avatar-upload': {
    component: FileUploadDemos.AvatarUpload,
    file: 'file-upload/avatar-upload.tsx',
  },
  'file-upload-with-progress': {
    component: FileUploadDemos.WithProgress,
    file: 'file-upload/with-progress.tsx',
  },
  'file-upload-rtl': {
    component: FileUploadDemos.Rtl,
    file: 'file-upload/rtl.tsx',
  },

  // Stepper demos
  'stepper-default': {
    component: StepperDemos.Default,
    file: 'stepper/default.tsx',
  },
  'stepper-orientations': {
    component: StepperDemos.Orientations,
    file: 'stepper/orientations.tsx',
  },
  'stepper-variants': {
    component: StepperDemos.Variants,
    file: 'stepper/variants.tsx',
  },
  'stepper-sizes': {
    component: StepperDemos.Sizes,
    file: 'stepper/sizes.tsx',
  },
  'stepper-colors': {
    component: StepperDemos.Colors,
    file: 'stepper/colors.tsx',
  },
  'stepper-icons': {
    component: StepperDemos.Icons,
    file: 'stepper/icons.tsx',
  },
  'stepper-states': {
    component: StepperDemos.States,
    file: 'stepper/states.tsx',
  },
  'stepper-linear': {
    component: StepperDemos.Linear,
    file: 'stepper/linear.tsx',
  },
  'stepper-compound': {
    component: StepperDemos.Compound,
    file: 'stepper/compound.tsx',
  },
  'stepper-checkout': {
    component: StepperDemos.Checkout,
    file: 'stepper/checkout.tsx',
  },
  'stepper-rtl': {
    component: StepperDemos.Rtl,
    file: 'stepper/rtl.tsx',
  },

  // Toast demos
  'toast-default': {
    component: ToastDemos.Default,
    file: 'toast/default.tsx',
  },
  'toast-types': {
    component: ToastDemos.Types,
    file: 'toast/types.tsx',
  },
  'toast-rich-colors': {
    component: ToastDemos.RichColors,
    file: 'toast/rich-colors.tsx',
  },
  'toast-positions': {
    component: ToastDemos.Positions,
    file: 'toast/positions.tsx',
  },
  'toast-expand': {
    component: ToastDemos.Expand,
    file: 'toast/expand.tsx',
  },
  'toast-actions': {
    component: ToastDemos.Actions,
    file: 'toast/actions.tsx',
  },
  'toast-promise': {
    component: ToastDemos.PromiseDemo,
    file: 'toast/promise.tsx',
  },
  'toast-invert': {
    component: ToastDemos.Invert,
    file: 'toast/invert.tsx',
  },
  'toast-in-modal': {
    component: ToastDemos.InModal,
    file: 'toast/in-modal.tsx',
  },
  'toast-rtl': {
    component: ToastDemos.Rtl,
    file: 'toast/rtl.tsx',
  },

  // DatePicker demos
  'date-picker-default': {
    component: DatePickerDemos.Default,
    file: 'date-picker/default.tsx',
  },
  'date-picker-controlled': {
    component: DatePickerDemos.Controlled,
    file: 'date-picker/controlled.tsx',
  },
  'date-picker-modes': {
    component: DatePickerDemos.PickerModes,
    file: 'date-picker/picker-modes.tsx',
  },
  'date-picker-formats': {
    component: DatePickerDemos.Formats,
    file: 'date-picker/formats.tsx',
  },
  'date-picker-icons': {
    component: DatePickerDemos.Icons,
    file: 'date-picker/icons.tsx',
  },
  'date-picker-full-width': {
    component: DatePickerDemos.FullWidth,
    file: 'date-picker/full-width.tsx',
  },
  'date-picker-presets': {
    component: DatePickerDemos.Presets,
    file: 'date-picker/presets.tsx',
  },
  'date-picker-variants': {
    component: DatePickerDemos.Variants,
    file: 'date-picker/variants.tsx',
  },
  'date-picker-sizes': {
    component: DatePickerDemos.Sizes,
    file: 'date-picker/sizes.tsx',
  },
  'date-picker-constraints': {
    component: DatePickerDemos.Constraints,
    file: 'date-picker/constraints.tsx',
  },
  'date-picker-custom-day': {
    component: DatePickerDemos.CustomDay,
    file: 'date-picker/custom-day.tsx',
  },
  'date-picker-customization': {
    component: DatePickerDemos.Customization,
    file: 'date-picker/customization.tsx',
  },
  'date-picker-utilities': {
    component: DatePickerDemos.Utilities,
    file: 'date-picker/utilities.tsx',
  },
  'date-picker-form-validation': {
    component: DatePickerDemos.FormValidation,
    file: 'date-picker/form-validation.tsx',
  },
  'date-picker-rtl': {
    component: DatePickerDemos.Rtl,
    file: 'date-picker/rtl.tsx',
  },

  // TimePicker demos
  'time-picker-default': {
    component: TimePickerDemos.Default,
    file: 'time-picker/default.tsx',
  },
  'time-picker-variants': {
    component: TimePickerDemos.Variants,
    file: 'time-picker/variants.tsx',
  },
  'time-picker-24h': {
    component: TimePickerDemos.TwentyFourHour,
    file: 'time-picker/twenty-four-hour.tsx',
  },
  'time-picker-hour-only': {
    component: TimePickerDemos.HourOnly,
    file: 'time-picker/hour-only.tsx',
  },
  'time-picker-slot-booking': {
    component: TimePickerDemos.SlotBooking,
    file: 'time-picker/slot-booking.tsx',
  },
  'time-picker-icons': {
    component: TimePickerDemos.Icons,
    file: 'time-picker/icons.tsx',
  },
  'time-picker-seconds': {
    component: TimePickerDemos.Seconds,
    file: 'time-picker/seconds.tsx',
  },
  'time-picker-presets': {
    component: TimePickerDemos.Presets,
    file: 'time-picker/presets.tsx',
  },
  'time-picker-constraints': {
    component: TimePickerDemos.Constraints,
    file: 'time-picker/constraints.tsx',
  },
  'time-picker-meeting-scheduler': {
    component: TimePickerDemos.MeetingScheduler,
    file: 'time-picker/meeting-scheduler.tsx',
  },
  'time-picker-rtl': {
    component: TimePickerDemos.Rtl,
    file: 'time-picker/rtl.tsx',
  },

  // Calendar demos
  'calendar-default': {
    component: CalendarDemos.Default,
    file: 'calendar/default.tsx',
  },
  'calendar-variants': {
    component: CalendarDemos.Variants,
    file: 'calendar/variants.tsx',
  },
  'calendar-sizes': {
    component: CalendarDemos.Sizes,
    file: 'calendar/sizes.tsx',
  },
  'calendar-views': {
    component: CalendarDemos.Views,
    file: 'calendar/views.tsx',
  },
  'calendar-constraints': {
    component: CalendarDemos.Constraints,
    file: 'calendar/constraints.tsx',
  },
  'calendar-events': {
    component: CalendarDemos.Events,
    file: 'calendar/events.tsx',
  },
  'calendar-custom-day': {
    component: CalendarDemos.CustomDay,
    file: 'calendar/custom-day.tsx',
  },
  'calendar-week-numbers': {
    component: CalendarDemos.WeekNumbers,
    file: 'calendar/week-numbers.tsx',
  },
  'calendar-rtl': {
    component: CalendarDemos.Rtl,
    file: 'calendar/rtl.tsx',
  },

  // RangeCalendar demos
  'range-calendar-default': {
    component: RangeCalendarDemos.Default,
    file: 'range-calendar/default.tsx',
  },
  'range-calendar-single-month': {
    component: RangeCalendarDemos.SingleMonth,
    file: 'range-calendar/single-month.tsx',
  },
  'range-calendar-page-behavior': {
    component: RangeCalendarDemos.PageBehavior,
    file: 'range-calendar/page-behavior.tsx',
  },
  'range-calendar-constraints': {
    component: RangeCalendarDemos.Constraints,
    file: 'range-calendar/constraints.tsx',
  },
  'range-calendar-custom-day': {
    component: RangeCalendarDemos.CustomDay,
    file: 'range-calendar/custom-day.tsx',
  },
  'range-calendar-rtl': {
    component: RangeCalendarDemos.Rtl,
    file: 'range-calendar/rtl.tsx',
  },

  // DateRangePicker demos
  'date-range-picker-default': {
    component: DateRangePickerDemos.Default,
    file: 'date-range-picker/default.tsx',
  },
  'date-range-picker-presets': {
    component: DateRangePickerDemos.Presets,
    file: 'date-range-picker/presets.tsx',
  },
  'date-range-picker-single-month': {
    component: DateRangePickerDemos.SingleMonth,
    file: 'date-range-picker/single-month.tsx',
  },
  'date-range-picker-constraints': {
    component: DateRangePickerDemos.Constraints,
    file: 'date-range-picker/constraints.tsx',
  },
  'date-range-picker-variants-sizes': {
    component: DateRangePickerDemos.VariantsSizes,
    file: 'date-range-picker/variants-sizes.tsx',
  },
  'date-range-picker-apply-cancel': {
    component: DateRangePickerDemos.ApplyCancel,
    file: 'date-range-picker/apply-cancel.tsx',
  },
  'date-range-picker-rtl': {
    component: DateRangePickerDemos.Rtl,
    file: 'date-range-picker/rtl.tsx',
  },

  // TimeClock demos
  'time-clock-default': {
    component: TimeClockDemos.Default,
    file: 'time-clock/default.tsx',
  },
  'time-clock-24h': {
    component: TimeClockDemos.TwentyFourHour,
    file: 'time-clock/twenty-four-hour.tsx',
  },
  'time-clock-minute-step': {
    component: TimeClockDemos.MinuteStep,
    file: 'time-clock/minute-step.tsx',
  },
  'time-clock-constraints': {
    component: TimeClockDemos.Constraints,
    file: 'time-clock/constraints.tsx',
  },
  'time-clock-sizes-variants': {
    component: TimeClockDemos.SizesVariants,
    file: 'time-clock/sizes-variants.tsx',
  },
  'time-clock-in-drawer': {
    component: TimeClockDemos.InDrawer,
    file: 'time-clock/in-drawer.tsx',
  },
  'time-clock-rtl': {
    component: TimeClockDemos.Rtl,
    file: 'time-clock/rtl.tsx',
  },

  // TimeClockPicker demos
  'time-clock-picker-default': {
    component: TimeClockPickerDemos.Default,
    file: 'time-clock-picker/default.tsx',
  },
  'time-clock-picker-24h': {
    component: TimeClockPickerDemos.TwentyFourHour,
    file: 'time-clock-picker/twenty-four-hour.tsx',
  },
  'time-clock-picker-constraints': {
    component: TimeClockPickerDemos.Constraints,
    file: 'time-clock-picker/constraints.tsx',
  },
  'time-clock-picker-sizes-variants': {
    component: TimeClockPickerDemos.SizesVariants,
    file: 'time-clock-picker/sizes-variants.tsx',
  },
  'time-clock-picker-apply-cancel': {
    component: TimeClockPickerDemos.ApplyCancel,
    file: 'time-clock-picker/apply-cancel.tsx',
  },
  'time-clock-picker-icons': {
    component: TimeClockPickerDemos.Icons,
    file: 'time-clock-picker/icons.tsx',
  },
  'time-clock-picker-rtl': {
    component: TimeClockPickerDemos.Rtl,
    file: 'time-clock-picker/rtl.tsx',
  },
};

export function getDemo(name: string): DemoItem | undefined {
  return demos[name];
}
