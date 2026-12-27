'use client';

import type { DropdownMenuTriggerProps } from './dropdown-menu.types';
import type { DOMAttributes, JSX, ReactElement } from 'react';

import { isValidElement } from 'react';
import { Pressable } from 'react-aria-components';

/**
 * Trigger wrapper for `DropdownMenu`. Wrap a pressable element such as `<Button />`.
 */
export function DropdownMenuTrigger({ children }: DropdownMenuTriggerProps): JSX.Element {
  if (isValidElement(children)) {
    return <Pressable>{children as ReactElement<DOMAttributes<Element>, string>}</Pressable>;
  }

  return (
    <Pressable>
      <button type="button">{children}</button>
    </Pressable>
  );
}

DropdownMenuTrigger.displayName = 'IdeasUI.DropdownMenuTrigger';
