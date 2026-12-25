'use client';

import type { CardDescriptionProps } from './card.types';
import type { JSX } from 'react';

import { forwardRef, useMemo } from 'react';
import { card as cardRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { useRequiredCardContext } from './card-context';

const LINE_CLAMP_CLASSES: Readonly<Record<NonNullable<CardDescriptionProps['lineClamp']>, string>> =
  {
    1: 'line-clamp-1',
    2: 'line-clamp-2',
    3: 'line-clamp-3',
    4: 'line-clamp-4',
    5: 'line-clamp-5',
    6: 'line-clamp-6',
  };

/** Body description text slot for Card with optional multi-line clamping. */
export const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ lineClamp, className, children, ...rest }, reference): JSX.Element => {
    const { size } = useRequiredCardContext('CardDescription');
    const styles = useMemo(() => cardRecipe({ size }), [size]);

    return (
      <p
        {...rest}
        ref={reference}
        className={cn(
          styles.description(),
          lineClamp ? LINE_CLAMP_CLASSES[lineClamp] : '',
          className,
        )}
        data-slot="card-description"
      >
        {children}
      </p>
    );
  },
);

CardDescription.displayName = 'IdeasUI.CardDescription';
