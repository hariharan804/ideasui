import type { DrawerTriggerProps } from './drawer.types';
import type { ComponentProps, ReactElement } from 'react';

import { Pressable } from 'react-aria-components';

type PressableChild = ComponentProps<typeof Pressable>['children'];

export function DrawerTrigger({ children }: Readonly<DrawerTriggerProps>): ReactElement {
  return <Pressable>{children as PressableChild}</Pressable>;
}

DrawerTrigger.displayName = 'IdeasUI.DrawerTrigger';
