'use client';

import type { TabsProps } from './tabs.types';
import type { JSX } from 'react';

import { forwardRef, useMemo } from 'react';
import { Tabs as AriaTabs } from 'react-aria-components';
import { tabs as tabsRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { Tab } from './tab';
import { TabList } from './tab-list';
import { TabPanel } from './tab-panel';
import { TabsContext } from './tabs-context';

/**
 * Tabs organizes related content into switchable views built on React Aria `Tabs`.
 * Supports compound dot notation (`Tabs.List`, `Tabs.Tab`, `Tabs.Panel`) and named exports.
 */
const TabsBase = forwardRef<HTMLDivElement, TabsProps>(
  (
    {
      variant = 'solid',
      color = 'primary',
      size = 'md',
      orientation = 'horizontal',
      fullWidth = false,
      items,
      'aria-label': ariaLabel = 'Tabs',
      classNames,
      slotProps,
      className,
      children,
      ...rest
    },
    reference,
  ): JSX.Element => {
    const styles = useMemo(
      () => tabsRecipe({ variant, color, size, orientation, fullWidth }),
      [variant, color, size, orientation, fullWidth],
    );

    const contextValue = useMemo(
      () => ({ variant, color, size, orientation, fullWidth, styles, classNames }),
      [variant, color, size, orientation, fullWidth, styles, classNames],
    );

    const content =
      items && items.length > 0 && !children ? (
        <>
          <TabList aria-label={ariaLabel} {...slotProps?.list}>
            {items.map((item) => (
              <Tab
                key={item.id}
                {...slotProps?.tab}
                endContent={item.endContent}
                id={item.id}
                isDisabled={item.isDisabled}
                startContent={item.startContent}
              >
                {item.label}
              </Tab>
            ))}
          </TabList>
          {items.map((item) => (
            <TabPanel key={item.id} {...slotProps?.panel} id={item.id}>
              {item.content}
            </TabPanel>
          ))}
        </>
      ) : (
        children
      );

    return (
      <TabsContext.Provider value={contextValue}>
        <AriaTabs
          {...rest}
          ref={reference}
          className={cn(styles.base(), classNames?.base, className)}
          data-orientation={orientation}
          data-slot="tabs"
          orientation={orientation}
        >
          {content}
        </AriaTabs>
      </TabsContext.Provider>
    );
  },
);

TabsBase.displayName = 'IdeasUI.Tabs';

export type TabsComponent = typeof TabsBase & {
  List: typeof TabList;
  Tab: typeof Tab;
  Panel: typeof TabPanel;
};

export const Tabs = TabsBase as TabsComponent;

Tabs.List = TabList;
Tabs.Tab = Tab;
Tabs.Panel = TabPanel;
