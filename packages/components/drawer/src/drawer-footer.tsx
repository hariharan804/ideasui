import type { DrawerFooterProps } from './drawer.types';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useDrawerContext } from './drawer-context';

export const DrawerFooter = forwardRef<HTMLDivElement, DrawerFooterProps>(
  ({ className, ...rest }, ref) => {
    const { styles, classNames } = useDrawerContext('DrawerFooter');

    return (
      <div
        ref={ref}
        className={cn(styles.footer(), classNames?.footer, className)}
        data-slot="drawer-footer"
        {...rest}
      />
    );
  },
);

DrawerFooter.displayName = 'IdeasUI.DrawerFooter';
