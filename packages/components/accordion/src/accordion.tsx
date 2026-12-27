'use client';

import type { AccordionProps } from './accordion.types';
import type { JSX } from 'react';

import { forwardRef, useMemo } from 'react';
import { DisclosureGroup as AriaDisclosureGroup } from 'react-aria-components';
import { accordion as accordionRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { AccordionContent } from './accordion-content';
import { AccordionContext } from './accordion-context';
import { AccordionItem } from './accordion-item';
import { AccordionTrigger } from './accordion-trigger';

/**
 * Accordion displays vertically stacked disclosure items built on React Aria `DisclosureGroup`.
 * Supports compound dot notation (`Accordion.Item`, `Accordion.Trigger`, `Accordion.Content`)
 * and standalone named exports.
 */
const AccordionBase = forwardRef<HTMLDivElement, AccordionProps>(
  (
    {
      variant = 'default',
      size = 'md',
      selectionMode = 'single',
      hideDividers = false,
      items,
      classNames,
      slotProps,
      className,
      children,
      ...rest
    },
    reference,
  ): JSX.Element => {
    const styles = useMemo(
      () => accordionRecipe({ variant, size, hideDividers }),
      [variant, size, hideDividers],
    );

    const contextValue = useMemo(
      () => ({ variant, size, hideDividers, styles, classNames }),
      [variant, size, hideDividers, styles, classNames],
    );

    const content =
      items && items.length > 0 && !children
        ? items.map((item) => (
            <AccordionItem
              key={item.id}
              {...slotProps?.item}
              id={item.id}
              isDisabled={item.isDisabled}
            >
              <AccordionTrigger
                {...slotProps?.trigger}
                as={item.as}
                hideIndicator={item.hideIndicator}
                indicator={item.indicator}
                startContent={item.startContent}
              >
                {item.title}
              </AccordionTrigger>
              <AccordionContent {...slotProps?.content}>{item.content}</AccordionContent>
            </AccordionItem>
          ))
        : children;

    return (
      <AccordionContext.Provider value={contextValue}>
        <AriaDisclosureGroup
          {...rest}
          ref={reference}
          allowsMultipleExpanded={selectionMode === 'multiple'}
          className={cn(styles.base(), classNames?.base, className)}
          data-slot="accordion"
        >
          {content}
        </AriaDisclosureGroup>
      </AccordionContext.Provider>
    );
  },
);

AccordionBase.displayName = 'IdeasUI.Accordion';

export type AccordionComponent = typeof AccordionBase & {
  Item: typeof AccordionItem;
  Trigger: typeof AccordionTrigger;
  Content: typeof AccordionContent;
};

export const Accordion = AccordionBase as AccordionComponent;

Accordion.Item = AccordionItem;
Accordion.Trigger = AccordionTrigger;
Accordion.Content = AccordionContent;
