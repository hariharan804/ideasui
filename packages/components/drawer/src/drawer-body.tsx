import type { DrawerBodyProps } from './drawer.types';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useDrawerContext } from './drawer-context';

export const DrawerBody = forwardRef<HTMLDivElement, DrawerBodyProps>(
  ({ className, ...rest }, ref) => {
    const { styles, classNames, slotProps } = useDrawerContext('DrawerBody');

    return (
      <div
        ref={ref}
        data-slot="drawer-body"
        {...slotProps?.body}
        {...rest}
        className={cn(styles.body(), classNames?.body, slotProps?.body?.className, className)}
      />
    );
  },
);

DrawerBody.displayName = 'IdeasUI.DrawerBody';
