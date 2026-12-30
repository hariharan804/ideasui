import type { DrawerDescriptionProps } from './drawer.types';

import { forwardRef } from 'react';
import { cn } from '@ideasui/utils';

import { useDrawerContext } from './drawer-context';

export const DrawerDescription = forwardRef<HTMLParagraphElement, DrawerDescriptionProps>(
  ({ className, ...rest }, ref) => {
    const { styles, classNames, slotProps } = useDrawerContext('DrawerDescription');

    return (
      <p
        ref={ref}
        data-slot="drawer-description"
        {...slotProps?.description}
        {...rest}
        className={cn(
          styles.description(),
          classNames?.description,
          slotProps?.description?.className,
          className,
        )}
      />
    );
  },
);

DrawerDescription.displayName = 'IdeasUI.DrawerDescription';
