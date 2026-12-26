'use client';

import type { AccordionTriggerProps } from './accordion.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { Button as AriaButton, Heading } from 'react-aria-components';
import { cn } from '@ideasui/utils';

import { useRequiredAccordionContext } from './accordion-context';

function DefaultChevron(): JSX.Element {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/** Interactive heading trigger that expands or collapses its paired `AccordionContent`. */
export const AccordionTrigger = forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  (
    { as = 'h3', startContent, indicator, hideIndicator = false, className, children, ...rest },
    reference,
  ): JSX.Element => {
    const { styles, classNames } = useRequiredAccordionContext('AccordionTrigger');
    const headingLevel = Number(as.slice(1));

    return (
      <Heading className="m-0 flex" level={headingLevel}>
        <AriaButton
          {...rest}
          ref={reference}
          className={cn(styles.trigger(), classNames?.trigger, className)}
          data-slot="accordion-trigger"
          slot="trigger"
        >
          <span className="flex min-w-0 flex-1 items-center gap-2.5">
            {startContent ? (
              <span aria-hidden="true" className="inline-flex shrink-0 items-center">
                {startContent}
              </span>
            ) : null}
            <span className="min-w-0">{children}</span>
          </span>
          {hideIndicator ? null : (
            <span
              aria-hidden="true"
              className={cn(styles.indicator(), classNames?.indicator)}
              data-slot="accordion-indicator"
            >
              {indicator ?? <DefaultChevron />}
            </span>
          )}
        </AriaButton>
      </Heading>
    );
  },
);

AccordionTrigger.displayName = 'IdeasUI.AccordionTrigger';
