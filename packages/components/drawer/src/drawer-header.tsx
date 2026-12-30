import type { DrawerHeaderProps } from './drawer.types';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { DrawerCloseButton } from './drawer-close-button';
import { useDrawerContext } from './drawer-context';

export const DrawerHeader = forwardRef<HTMLDivElement, DrawerHeaderProps>(
  ({ className, children, ...rest }, ref) => {
    const { styles, classNames, slotProps, showCloseButton } = useDrawerContext('DrawerHeader');

    return (
      <div
        ref={ref}
        data-slot="drawer-header"
        {...slotProps?.header}
        {...rest}
        className={cn(styles.header(), classNames?.header, slotProps?.header?.className, className)}
      >
        <div className="min-w-0 flex-1">{children}</div>
        {showCloseButton ? <DrawerCloseButton /> : null}
      </div>
    );
  },
);

DrawerHeader.displayName = 'IdeasUI.DrawerHeader';
