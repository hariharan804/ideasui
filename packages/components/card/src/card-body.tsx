'use client';

import type { CardBodyProps } from './card.types';
import type { JSX } from 'react';

import { forwardRef, useMemo } from 'react';
import { card as cardRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { useRequiredCardContext } from './card-context';

/** Primary content slot for Card. */
export const CardBody = forwardRef<HTMLDivElement, CardBodyProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const { size } = useRequiredCardContext('CardBody');
    const styles = useMemo(() => cardRecipe({ size }), [size]);

    return (
      <div {...rest} ref={reference} className={cn(styles.body(), className)} data-slot="card-body">
        {children}
      </div>
    );
  },
);

CardBody.displayName = 'IdeasUI.CardBody';
