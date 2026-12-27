import type { DrawerBodyProps } from './drawer.types';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useDrawerContext } from './drawer-context';

export const DrawerBody = forwardRef<HTMLDivElement, DrawerBodyProps>(
  ({ className, ...rest }, ref) => {
    const { styles, classNames } = useDrawerContext('DrawerBody');

    return (
      <div
        ref={ref}
        className={cn(styles.body(), classNames?.body, className)}
        data-slot="drawer-body"
        {...rest}
      />
    );
  },
);

DrawerBody.displayName = 'IdeasUI.DrawerBody';
