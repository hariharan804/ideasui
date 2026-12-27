import type { DrawerDescriptionProps } from './drawer.types';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useDrawerContext } from './drawer-context';

export const DrawerDescription = forwardRef<HTMLParagraphElement, DrawerDescriptionProps>(
  ({ className, ...rest }, ref) => {
    const { styles, classNames } = useDrawerContext('DrawerDescription');

    return (
      <p
        ref={ref}
        className={cn(styles.description(), classNames?.description, className)}
        data-slot="drawer-description"
        {...rest}
      />
    );
  },
);

DrawerDescription.displayName = 'IdeasUI.DrawerDescription';
