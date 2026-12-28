import type { DrawerFooterProps } from './drawer.types';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useDrawerContext } from './drawer-context';

export const DrawerFooter = forwardRef<HTMLDivElement, DrawerFooterProps>(
  ({ className, ...rest }, ref) => {
    const { styles, classNames, slotProps } = useDrawerContext('DrawerFooter');

    return (
      <div
        ref={ref}
        data-slot="drawer-footer"
        {...slotProps?.footer}
        {...rest}
        className={cn(styles.footer(), classNames?.footer, slotProps?.footer?.className, className)}
      />
    );
  },
);

DrawerFooter.displayName = 'IdeasUI.DrawerFooter';
