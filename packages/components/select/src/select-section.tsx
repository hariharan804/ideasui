'use client';

import type { SelectSectionProps } from './select.types';
import type { JSX } from 'react';

import { forwardRef } from 'react';
import { Header, ListBoxSection } from 'react-aria-components';
import { cn } from '@ideasui/utils';

import { useRequiredSelectContext } from './select-context';

/** Groups related `SelectOption` entries under a non-interactive heading. */
export const SelectSection = forwardRef<HTMLElement, SelectSectionProps>(
  ({ title, className, children, ...rest }, reference): JSX.Element => {
    const { styles, classNames } = useRequiredSelectContext('SelectSection');

    return (
      <ListBoxSection
        {...(rest as Record<string, unknown>)}
        ref={reference}
        className={cn(styles.section(), classNames?.section, className)}
        data-slot="select-section"
      >
        {title ? <Header className={styles.sectionHeader()}>{title}</Header> : null}
        {children}
      </ListBoxSection>
    );
  },
);

SelectSection.displayName = 'IdeasUI.SelectSection';
