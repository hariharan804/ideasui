import type { DrawerTitleProps } from './drawer.types';

import { forwardRef } from 'react';
import { Heading } from 'react-aria-components';
import { cn } from '@ideasui/utils';

import { useDrawerContext } from './drawer-context';

export const DrawerTitle = forwardRef<HTMLHeadingElement, DrawerTitleProps>(
  ({ className, ...rest }, ref) => {
    const { styles, classNames } = useDrawerContext('DrawerTitle');

    return (
      <Heading
        ref={ref}
        className={cn(styles.title(), classNames?.title, className)}
        data-slot="drawer-title"
        slot="title"
        {...rest}
      />
    );
  },
);

DrawerTitle.displayName = 'IdeasUI.DrawerTitle';
