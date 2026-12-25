'use client';

import type { CardTitleProps } from './card.types';
import type { JSX } from 'react';

import { forwardRef, useMemo } from 'react';
import { card as cardRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { useRequiredCardContext } from './card-context';

/** Semantic heading slot for Card (defaults to `h3`). */
export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ as: Tag = 'h3', className, children, ...rest }, reference): JSX.Element => {
    const { size } = useRequiredCardContext('CardTitle');
    const styles = useMemo(() => cardRecipe({ size }), [size]);

    return (
      <Tag
        {...rest}
        ref={reference}
        className={cn(styles.title(), className)}
        data-slot="card-title"
      >
        {children}
      </Tag>
    );
  },
);

CardTitle.displayName = 'IdeasUI.CardTitle';
