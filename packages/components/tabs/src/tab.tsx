'use client';

import type { TabProps } from './tabs.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { Tab as AriaTab } from 'react-aria-components';
import { cn } from '@ideasui/utils';

import { useRequiredTabsContext } from './tabs-context';

/** Interactive tab trigger button paired with a `TabPanel` via matching `id`. */
export const Tab = forwardRef<HTMLDivElement, TabProps>(
  ({ startContent, endContent, className, children, ...rest }, reference): JSX.Element => {
    const { styles, classNames } = useRequiredTabsContext('Tab');

    return (
      <AriaTab
        {...rest}
        ref={reference}
        className={cn(styles.tab(), classNames?.tab, className)}
        data-slot="tab"
      >
        {startContent ? (
          <span aria-hidden="true" className="inline-flex shrink-0 items-center">
            {startContent}
          </span>
        ) : null}
        {children}
        {endContent ? (
          <span className="inline-flex shrink-0 items-center">{endContent}</span>
        ) : null}
      </AriaTab>
    );
  },
);

Tab.displayName = 'IdeasUI.Tab';
