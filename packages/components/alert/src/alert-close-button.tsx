import type { AlertCloseButtonProps } from './alert.types';
import type { MouseEvent } from 'react';

import { forwardRef, useCallback } from 'react';
import { cn } from '@ideasui/utils';

import { useAlertContext } from './alert-context';
import { DefaultCloseIcon } from './alert-icons';

export const AlertCloseButton = forwardRef<HTMLButtonElement, AlertCloseButtonProps>(
  ({ className, children, onClick, 'aria-label': ariaLabel, ...rest }, ref) => {
    const { styles, classNames, slotProps, closeLabel, onDismiss } =
      useAlertContext('AlertCloseButton');

    const slotOnClick = slotProps?.closeButton?.onClick;

    const handleClick = useCallback(
      (event: MouseEvent<HTMLButtonElement>) => {
        slotOnClick?.(event);
        onClick?.(event);
        if (!event.defaultPrevented) {
          onDismiss();
        }
      },
      [slotOnClick, onClick, onDismiss],
    );

    return (
      <button
        ref={ref}
        aria-label={ariaLabel ?? closeLabel}
        data-slot="alert-close-button"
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
        {children ?? <DefaultCloseIcon />}
      </button>
    );
  },
);

AlertCloseButton.displayName = 'IdeasUI.AlertCloseButton';
