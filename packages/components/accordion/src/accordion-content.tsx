'use client';

import type { AccordionContentProps } from './accordion.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { DisclosurePanel as AriaDisclosurePanel } from 'react-aria-components';
import { cn } from '@ideasui/utils';

import { useRequiredAccordionContext } from './accordion-context';

/** Collapsible content panel with smooth open/close grid-row animation. */
export const AccordionContent = forwardRef<HTMLDivElement, AccordionContentProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const { styles, classNames } = useRequiredAccordionContext('AccordionContent');

    return (
      <AriaDisclosurePanel
        {...rest}
        ref={reference}
        className={cn(styles.content(), classNames?.content)}
        data-slot="accordion-content"
      >
        <div className="ideasui-accordion__content-viewport min-h-0 overflow-hidden">
          <div className={cn(styles.contentInner(), className)}>{children}</div>
        </div>
      </AriaDisclosurePanel>
    );
  },
);

AccordionContent.displayName = 'IdeasUI.AccordionContent';
