'use client';

import type { PopoverTriggerProps } from './popover.types';
import type { DOMAttributes, JSX, ReactElement } from 'react';

import { isValidElement } from 'react';
import { Pressable } from 'react-aria-components';

/** Trigger wrapper for `Popover`. Wrap a pressable element such as `<Button />`. */
export function PopoverTrigger({ children }: PopoverTriggerProps): JSX.Element {
  if (isValidElement(children)) {
    return <Pressable>{children as ReactElement<DOMAttributes<Element>, string>}</Pressable>;
  }

  return (
    <Pressable>
      <button type="button">{children}</button>
    </Pressable>
  );
}

PopoverTrigger.displayName = 'IdeasUI.PopoverTrigger';
