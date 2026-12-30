import type { DrawerCloseButtonProps } from './drawer.types';
import type { MouseEvent } from 'react';

import { forwardRef, useCallback, useContext } from 'react';
import { OverlayTriggerStateContext } from 'react-aria-components';
import { cn } from '@ideasui/utils';

import { useDrawerContext } from './drawer-context';

const CLOSE_ICON = (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    viewBox="0 0 24 24"
    width="16"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

export const DrawerCloseButton = forwardRef<HTMLButtonElement, DrawerCloseButtonProps>(
  ({ className, children, onClick, 'aria-label': ariaLabel = 'Close drawer', ...rest }, ref) => {
    const { styles, classNames, slotProps, onOpenChange } = useDrawerContext('DrawerCloseButton');
    const overlayState = useContext(OverlayTriggerStateContext);

    const handleClick = useCallback(
      (event: MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          if (overlayState) {
            overlayState.close();
          } else {
            onOpenChange?.(false);
          }
        }
      },
      [onClick, overlayState, onOpenChange],
    );

    return (
      <button
        ref={ref}
        aria-label={ariaLabel}
        data-slot="drawer-close-button"
        type="button"
        {...slotProps?.closeButton}
        {...rest}
        className={cn(
          styles.closeButton(),
          classNames?.closeButton,
          slotProps?.closeButton?.className,
          className,
        )}
        onClick={handleClick}
      >
        {children ?? CLOSE_ICON}
      </button>
    );
  },
);

DrawerCloseButton.displayName = 'IdeasUI.DrawerCloseButton';
