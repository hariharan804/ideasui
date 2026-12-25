'use client';

import type { CardFooterProps } from './card.types';
import type { JSX } from 'react';

import { forwardRef, useMemo } from 'react';
import { card as cardRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { useRequiredCardContext } from './card-context';

/** Bottom section slot for Card — actions, pricing, and metadata. */
export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  (
    { hasDivider = false, justify = 'start', className, children, ...rest },
    reference,
  ): JSX.Element => {
    const { size } = useRequiredCardContext('CardFooter');
    const styles = useMemo(
      () => cardRecipe({ size, hasFooterDivider: hasDivider, footerJustify: justify }),
      [size, hasDivider, justify],
    );

    return (
      <div
        {...rest}
        ref={reference}
        className={cn(styles.footer(), className)}
        data-slot="card-footer"
      >
        {children}
      </div>
    );
  },
);

CardFooter.displayName = 'IdeasUI.CardFooter';
