'use client';

import type { PopoverProps } from './popover.types';
import type { JSX } from 'react';

import { useId, useMemo } from 'react';
import { DialogTrigger as AriaDialogTrigger } from 'react-aria-components';
import { popover as popoverRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { PopoverArrow } from './popover-arrow';
import { PopoverContent } from './popover-content';
import { PopoverContext } from './popover-context';
import {
  PopoverBody,
  PopoverCloseButton,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverTitle,
} from './popover-parts';
import { PopoverTrigger } from './popover-trigger';

function renderShorthandContent(props: PopoverProps): JSX.Element {
  const {
    title,
    description,
    footer,
    showArrow = false,
    hasHeaderDivider = false,
    hasFooterDivider = false,
    footerJustify = 'end',
    hideCloseButton = false,
    slotProps,
    children,
  } = props;

  return (
    <>
      {showArrow ? <PopoverArrow {...slotProps?.arrow} /> : null}
      {hideCloseButton ? null : <PopoverCloseButton {...slotProps?.closeButton} />}
      {title !== undefined || description !== undefined ? (
        <PopoverHeader hasDivider={hasHeaderDivider} {...slotProps?.header}>
          {title === undefined ? null : <PopoverTitle {...slotProps?.title}>{title}</PopoverTitle>}
          {description === undefined ? null : (
            <PopoverDescription {...slotProps?.description}>{description}</PopoverDescription>
          )}
        </PopoverHeader>
      ) : null}
      {children ? <PopoverBody {...slotProps?.body}>{children}</PopoverBody> : null}
      {footer === undefined ? null : (
        <PopoverFooter hasDivider={hasFooterDivider} justify={footerJustify} {...slotProps?.footer}>
          {footer}
        </PopoverFooter>
      )}
    </>
  );
}

/**
 * Popover displays rich interactive floating content anchored to a trigger element.
 * Built on `@ideasui/overlay` and React Aria `DialogTrigger` / `Dialog`.
 * Supports both Single Component (Shorthand) and Compound APIs.
 */
function PopoverBase(props: PopoverProps): JSX.Element {
  const {
    trigger,
    isOpen,
    defaultOpen = false,
    onOpenChange,
    placement = 'bottom',
    shouldFlip = true,
    offset = 8,
    crossOffset = 0,
    size = 'sm',
    isDismissable = true,
    isKeyboardDismissDisabled = false,
    isNonModal = true,
    classNames,
    slotProps,
    className,
    style,
    children,
  } = props;

  const autoId = useId();
  const descriptionId = `ideasui-popover-desc-${autoId}`;
  const styles = useMemo(() => popoverRecipe({ size }), [size]);

  const contextValue = useMemo(
    () => ({
      size,
      placement,
      shouldFlip,
      offset,
      crossOffset,
      isDismissable,
      isKeyboardDismissDisabled,
      isNonModal,
      descriptionId,
      styles,
      classNames,
    }),
    [
      size,
      placement,
      shouldFlip,
      offset,
      crossOffset,
      isDismissable,
      isKeyboardDismissDisabled,
      isNonModal,
      descriptionId,
      styles,
      classNames,
    ],
  );

  const isShorthand = trigger !== undefined;

  return (
    <PopoverContext.Provider value={contextValue}>
      <AriaDialogTrigger defaultOpen={defaultOpen} isOpen={isOpen} onOpenChange={onOpenChange}>
        {isShorthand ? (
          <>
            <PopoverTrigger>{trigger}</PopoverTrigger>
            <PopoverContent
              {...slotProps?.content}
              className={cn(slotProps?.content?.className, className)}
              style={
                slotProps?.content?.style || style
                  ? { ...slotProps?.content?.style, ...style }
                  : undefined
              }
            >
              {renderShorthandContent(props)}
            </PopoverContent>
          </>
        ) : (
          children
        )}
      </AriaDialogTrigger>
    </PopoverContext.Provider>
  );
}

PopoverBase.displayName = 'IdeasUI.Popover';

export type PopoverComponent = typeof PopoverBase & {
  Trigger: typeof PopoverTrigger;
  Content: typeof PopoverContent;
  Arrow: typeof PopoverArrow;
  Header: typeof PopoverHeader;
  Title: typeof PopoverTitle;
  Description: typeof PopoverDescription;
  Body: typeof PopoverBody;
  Footer: typeof PopoverFooter;
  CloseButton: typeof PopoverCloseButton;
};

export const Popover = PopoverBase as PopoverComponent;

Popover.Trigger = PopoverTrigger;
Popover.Content = PopoverContent;
Popover.Arrow = PopoverArrow;
Popover.Header = PopoverHeader;
Popover.Title = PopoverTitle;
Popover.Description = PopoverDescription;
Popover.Body = PopoverBody;
Popover.Footer = PopoverFooter;
Popover.CloseButton = PopoverCloseButton;
