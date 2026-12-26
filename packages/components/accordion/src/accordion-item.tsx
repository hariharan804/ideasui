'use client';

import type { AccordionItemProps } from './accordion.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { Disclosure as AriaDisclosure } from 'react-aria-components';
import { cn } from '@ideasui/utils';

import { useRequiredAccordionContext } from './accordion-context';

/** Individual disclosure item inside an `Accordion`. */
export const AccordionItem = forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ id, isDisabled, className, children, ...rest }, reference): JSX.Element => {
    const { styles, classNames } = useRequiredAccordionContext('AccordionItem');

    return (
      <AriaDisclosure
        {...rest}
        ref={reference}
        className={cn(styles.item(), classNames?.item, className)}
        data-slot="accordion-item"
        id={id}
        isDisabled={isDisabled}
      >
        {children}
      </AriaDisclosure>
    );
  },
);

AccordionItem.displayName = 'IdeasUI.AccordionItem';
