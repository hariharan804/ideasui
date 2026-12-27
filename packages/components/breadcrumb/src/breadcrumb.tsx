'use client';

import type { BreadcrumbProps } from './breadcrumb.types';
import type { JSX, ReactNode } from 'react';

import { Children, Fragment, forwardRef, isValidElement, useMemo } from 'react';
import { breadcrumb as breadcrumbRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { BreadcrumbContext } from './breadcrumb-context';
import { BreadcrumbEllipsis } from './breadcrumb-ellipsis';
import { BreadcrumbItem } from './breadcrumb-item';
import { BreadcrumbSeparator } from './breadcrumb-separator';

function getCollapsedItems(
  items: readonly ReactNode[],
  maxItems: number | undefined,
  before: number,
  after: number,
  ellipsisProps?: BreadcrumbProps['slotProps'] extends undefined
    ? undefined
    : NonNullable<BreadcrumbProps['slotProps']>['ellipsis'],
): readonly ReactNode[] {
  if (!maxItems || items.length <= maxItems || before + after >= items.length) {
    return items;
  }

  const head = items.slice(0, Math.max(0, before));
  const tail = items.slice(items.length - Math.max(0, after));

  return [...head, <BreadcrumbEllipsis key="breadcrumb-ellipsis" {...ellipsisProps} />, ...tail];
}

/**
 * Breadcrumb displays the user's current location within a hierarchy.
 * Supports compound dot notation (`Breadcrumb.Item`, `Breadcrumb.Separator`, `Breadcrumb.Ellipsis`)
 * and standalone named exports.
 */
const BreadcrumbBase = forwardRef<HTMLElement, BreadcrumbProps>(
  (
    {
      'aria-label': ariaLabel = 'Breadcrumb',
      variant = 'default',
      size = 'md',
      separator = '/',
      maxItems,
      itemsBeforeCollapse = 1,
      itemsAfterCollapse = 2,
      isDisabled = false,
      items,
      classNames,
      slotProps,
      className,
      children,
      ...rest
    },
    reference,
  ): JSX.Element => {
    const styles = useMemo(() => breadcrumbRecipe({ variant, size }), [variant, size]);

    const contextValue = useMemo(
      () => ({ variant, size, separator, isDisabled, styles, classNames }),
      [variant, size, separator, isDisabled, styles, classNames],
    );

    const renderedChildren =
      items && items.length > 0 && !children
        ? items.map((item, index) => (
            <BreadcrumbItem
              key={item.href ?? index}
              {...slotProps?.item}
              as={item.as}
              endContent={item.endContent}
              href={item.href}
              isCurrent={item.isCurrent}
              isDisabled={item.isDisabled}
              startContent={item.startContent}
            >
              {item.label}
            </BreadcrumbItem>
          ))
        : children;

    const rawItems = Children.toArray(renderedChildren).filter(isValidElement);
    const visibleItems = getCollapsedItems(
      rawItems,
      maxItems,
      itemsBeforeCollapse,
      itemsAfterCollapse,
      slotProps?.ellipsis,
    );

    return (
      <BreadcrumbContext.Provider value={contextValue}>
        <nav
          {...rest}
          ref={reference}
          aria-label={ariaLabel}
          className={cn(styles.base(), classNames?.base, className)}
          data-slot="breadcrumb"
        >
          <ol
            data-slot="breadcrumb-list"
            {...slotProps?.list}
            className={cn(styles.list(), classNames?.list, slotProps?.list?.className)}
          >
            {visibleItems.map((child, index) => (
              <Fragment key={isValidElement(child) && child.key !== null ? child.key : index}>
                {index > 0 ? <BreadcrumbSeparator {...slotProps?.separator} /> : null}
                {child}
              </Fragment>
            ))}
          </ol>
        </nav>
      </BreadcrumbContext.Provider>
    );
  },
);

BreadcrumbBase.displayName = 'IdeasUI.Breadcrumb';

export type BreadcrumbComponent = typeof BreadcrumbBase & {
  Item: typeof BreadcrumbItem;
  Separator: typeof BreadcrumbSeparator;
  Ellipsis: typeof BreadcrumbEllipsis;
};

export const Breadcrumb = BreadcrumbBase as BreadcrumbComponent;

Breadcrumb.Item = BreadcrumbItem;
Breadcrumb.Separator = BreadcrumbSeparator;
Breadcrumb.Ellipsis = BreadcrumbEllipsis;
