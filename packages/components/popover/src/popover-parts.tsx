'use client';

import type {
  PopoverBodyProps,
  PopoverCloseButtonProps,
  PopoverDescriptionProps,
  PopoverFooterProps,
  PopoverHeaderProps,
  PopoverTitleProps,
} from './popover.types';
import type { JSX } from 'react';

import { forwardRef, useContext } from 'react';
import { Heading as AriaHeading, OverlayTriggerStateContext } from 'react-aria-components';
import { popover as popoverRecipe } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { useRequiredPopoverContext } from './popover-context';

/** Top heading container inside `PopoverContent`. */
export const PopoverHeader = forwardRef<HTMLDivElement, PopoverHeaderProps>(
  ({ hasDivider = false, className, children, ...rest }, reference): JSX.Element => {
    const context = useRequiredPopoverContext('PopoverHeader');
    const slotStyles = hasDivider
      ? popoverRecipe({ size: context.size, hasDivider: true })
      : context.styles;

    return (
      <div
        {...rest}
        ref={reference}
        className={cn(slotStyles.header(), context.classNames?.header, className)}
        data-slot="popover-header"
      >
        {children}
      </div>
    );
  },
);

PopoverHeader.displayName = 'IdeasUI.PopoverHeader';

/** Semantic heading auto-linked to `aria-labelledby`. */
export const PopoverTitle = forwardRef<HTMLHeadingElement, PopoverTitleProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const context = useRequiredPopoverContext('PopoverTitle');

    return (
      <AriaHeading
        {...rest}
        ref={reference}
        className={cn(context.styles.title(), context.classNames?.title, className)}
        data-slot="popover-title"
        slot="title"
      >
        {children}
      </AriaHeading>
    );
  },
);

PopoverTitle.displayName = 'IdeasUI.PopoverTitle';

/** Accessible description linked to `aria-describedby`. */
export const PopoverDescription = forwardRef<HTMLParagraphElement, PopoverDescriptionProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const context = useRequiredPopoverContext('PopoverDescription');

    return (
      <p
        {...rest}
        ref={reference}
        className={cn(context.styles.description(), context.classNames?.description, className)}
        data-slot="popover-description"
        id={context.descriptionId}
      >
        {children}
      </p>
    );
  },
);

PopoverDescription.displayName = 'IdeasUI.PopoverDescription';

/** Main content region inside `PopoverContent`. */
export const PopoverBody = forwardRef<HTMLDivElement, PopoverBodyProps>(
  ({ className, children, ...rest }, reference): JSX.Element => {
    const context = useRequiredPopoverContext('PopoverBody');

    return (
      <div
        {...rest}
        ref={reference}
        className={cn(context.styles.body(), context.classNames?.body, className)}
        data-slot="popover-body"
      >
        {children}
      </div>
    );
  },
);

PopoverBody.displayName = 'IdeasUI.PopoverBody';

/** Bottom action bar inside `PopoverContent`. */
export const PopoverFooter = forwardRef<HTMLDivElement, PopoverFooterProps>(
  (
    { hasDivider = false, justify = 'end', className, children, ...rest },
    reference,
  ): JSX.Element => {
    const context = useRequiredPopoverContext('PopoverFooter');
    const slotStyles = popoverRecipe({
      size: context.size,
      hasDivider,
      footerJustify: justify,
    });

    return (
      <div
        {...rest}
        ref={reference}
        className={cn(slotStyles.footer(), context.classNames?.footer, className)}
        data-slot="popover-footer"
      >
        {children}
      </div>
    );
  },
);

PopoverFooter.displayName = 'IdeasUI.PopoverFooter';

/** Accessible close button positioned at the top-right corner of a `Popover`. */
export const PopoverCloseButton = forwardRef<HTMLButtonElement, PopoverCloseButtonProps>(
  (
    { 'aria-label': ariaLabel = 'Close', className, children, onClick, ...rest },
    reference,
  ): JSX.Element => {
    const context = useRequiredPopoverContext('PopoverCloseButton');
    const state = useContext(OverlayTriggerStateContext);

    return (
      <button
        {...rest}
        ref={reference}
        aria-label={ariaLabel}
        className={cn(context.styles.closeButton(), context.classNames?.closeButton, className)}
        data-slot="popover-close-button"
        type="button"
        onClick={(event) => {
          onClick?.(event);
          state?.close();
        }}
      >
        {children ?? (
          <svg
            aria-hidden="true"
            className="size-4"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        )}
      </button>
    );
  },
);

PopoverCloseButton.displayName = 'IdeasUI.PopoverCloseButton';
