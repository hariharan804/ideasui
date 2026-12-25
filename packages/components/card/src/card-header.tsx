'use client';

import type { CardHeaderProps } from './card.types';
import type { JSX } from 'react';

import { forwardRef, useMemo } from 'react';
import { card as cardRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { useRequiredCardContext } from './card-context';

/** Top section slot for Card — titles, badges, avatars, and header actions. */
export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ hasDivider = false, className, children, ...rest }, reference): JSX.Element => {
    const { size } = useRequiredCardContext('CardHeader');
    const styles = useMemo(
      () => cardRecipe({ size, hasHeaderDivider: hasDivider }),
      [size, hasDivider],
    );

    return (
      <div
        {...rest}
        ref={reference}
        className={cn(styles.header(), className)}
        data-slot="card-header"
      >
        {children}
      </div>
    );
  },
);

CardHeader.displayName = 'IdeasUI.CardHeader';
