import type { DrawerTitleProps } from './drawer.types';

import { forwardRef } from 'react';
import { Heading } from 'react-aria-components';
import { cn } from '@ideasui/utils';

import { useDrawerContext } from './drawer-context';

export const DrawerTitle = forwardRef<HTMLHeadingElement, DrawerTitleProps>(
  ({ className, ...rest }, ref) => {
    const { styles, classNames, slotProps } = useDrawerContext('DrawerTitle');

    return (
      <Heading
        ref={ref}
        data-slot="drawer-title"
        slot="title"
        {...slotProps?.title}
        {...rest}
        className={cn(styles.title(), classNames?.title, slotProps?.title?.className, className)}
      />
    );
  },
);

DrawerTitle.displayName = 'IdeasUI.DrawerTitle';
