'use client';

export { Switch } from './switch';
export { SwitchGroup } from './switch-group';
export { SwitchGroupLabel } from './switch-group-label';
export { SwitchGroupDescription } from './switch-group-description';
export { SwitchGroupError } from './switch-group-error';
export {
  SwitchGroupContext,
  useSwitchGroupContext,
  useRequiredSwitchGroupContext,
} from './switch-context';

export type {
  SwitchProps,
  SwitchSlotProps,
  SwitchComponent,
  SwitchGroupProps,
  SwitchGroupLabelProps,
  SwitchGroupDescriptionProps,
  SwitchGroupErrorProps,
  SwitchGroupContextValue,
  SwitchVariant,
  SwitchColor,
  SwitchSize,
  SwitchLabelPlacement,
} from './switch.types';
