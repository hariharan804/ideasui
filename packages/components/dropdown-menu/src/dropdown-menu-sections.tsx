'use client';

import type {
  DropdownMenuLabelProps,
  DropdownMenuSectionProps,
  DropdownMenuSeparatorProps,
} from './dropdown-menu.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import {
  Header as AriaHeader,
  MenuSection as AriaMenuSection,
  Separator as AriaSeparator,
} from 'react-aria-components';
import { cn } from '@ideasui/utils';

import { useRequiredDropdownMenuContext } from './dropdown-menu-context';

/** Groups related `DropdownMenuItem` elements with an optional `DropdownMenuLabel`. */
export const DropdownMenuSection = forwardRef<HTMLElement, DropdownMenuSectionProps>(
  ({ className, children }, reference): JSX.Element => {
    const context = useRequiredDropdownMenuContext('DropdownMenuSection');

    return (
      <AriaMenuSection
        ref={reference}
        className={cn(context.styles.section(), context.classNames?.section, className)}
        data-slot="dropdown-menu-section"
      >
        {children}
      </AriaMenuSection>
    );
  },
);

DropdownMenuSection.displayName = 'IdeasUI.DropdownMenuSection';

/** Non-interactive heading inside a `DropdownMenuSection`. */
export const DropdownMenuLabel = forwardRef<HTMLElement, DropdownMenuLabelProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const context = useRequiredDropdownMenuContext('DropdownMenuLabel');

    return (
      <AriaHeader
        {...rest}
        ref={reference}
        className={cn(context.styles.label(), context.classNames?.label, className)}
        data-slot="dropdown-menu-label"
      >
        {children}
      </AriaHeader>
    );
  },
);

DropdownMenuLabel.displayName = 'IdeasUI.DropdownMenuLabel';

/** Semantic separator dividing groups of menu items. */
export const DropdownMenuSeparator = forwardRef<HTMLElement, DropdownMenuSeparatorProps>(
  ({ className }, reference): JSX.Element => {
    const context = useRequiredDropdownMenuContext('DropdownMenuSeparator');

    return (
      <AriaSeparator
        ref={reference}
        className={cn(context.styles.separator(), context.classNames?.separator, className)}
        data-slot="dropdown-menu-separator"
      />
    );
  },
);

DropdownMenuSeparator.displayName = 'IdeasUI.DropdownMenuSeparator';
