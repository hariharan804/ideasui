'use client';

import type { TabPanelProps } from './tabs.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { TabPanel as AriaTabPanel } from 'react-aria-components';
import { cn } from '@ideasui/utils';

import { useRequiredTabsContext } from './tabs-context';

/** Accessible content panel linked automatically to its paired `Tab`. */
export const TabPanel = forwardRef<HTMLDivElement, TabPanelProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const { styles, classNames } = useRequiredTabsContext('TabPanel');

    return (
      <AriaTabPanel
        {...rest}
        ref={reference}
        className={cn(styles.panel(), classNames?.panel, className)}
        data-slot="tab-panel"
      >
        {children}
      </AriaTabPanel>
    );
  },
);

TabPanel.displayName = 'IdeasUI.TabPanel';
