'use client';

import type { TabListProps } from './tabs.types';
import type { JSX, Ref } from 'react';

import { forwardRef } from 'react';
import { TabList as AriaTabList } from 'react-aria-components';
import { cn } from '@ideasui/utils';

import { useRequiredTabsContext } from './tabs-context';

/** Scrollable container for `Tab` triggers implementing `role="tablist"`. */
function TabListInner<T extends object = object>(
  { className, ...rest }: TabListProps<T>,
  reference: Ref<HTMLDivElement>,
): JSX.Element {
  const { styles, classNames } = useRequiredTabsContext('TabList');

  return (
    <AriaTabList
      {...rest}
      ref={reference}
      className={cn(styles.list(), classNames?.list, className)}
      data-slot="tab-list"
    />
  );
}

export const TabList = forwardRef(TabListInner) as (<T extends object = object>(
  props: TabListProps<T> & { readonly ref?: Ref<HTMLDivElement> },
) => JSX.Element) & {
  displayName?: string;
};

TabList.displayName = 'IdeasUI.TabList';
