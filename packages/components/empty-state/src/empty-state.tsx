import type { EmptyStateProps } from './empty-state.types';
import type { EmptyStateContextValue } from './empty-state-context';

import { forwardRef, useMemo } from 'react';
import { emptyState } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { EmptyStateActions } from './empty-state-actions';
import { EmptyStateContext } from './empty-state-context';
import { EmptyStateDescription } from './empty-state-description';
import { EmptyStateHeader } from './empty-state-header';
import { EmptyStateMedia } from './empty-state-media';
import { EmptyStateTitle } from './empty-state-title';

const EmptyStateRoot = forwardRef<HTMLDivElement, EmptyStateProps>((props, ref) => {
  const {
    variant = 'default',
    size = 'md',
    align = 'center',
    mediaVariant = 'icon',
    icon,
    title,
    description,
    action,
    className,
    classNames,
    slotProps,
    children,
    ...rest
  } = props;

  const styles = useMemo(
    () => emptyState({ variant, size, align, mediaVariant }),
    [variant, size, align, mediaVariant],
  );

  const contextValue = useMemo<EmptyStateContextValue>(
    () => ({
      styles,
      classNames,
      slotProps,
      size,
      mediaVariant,
    }),
    [styles, classNames, slotProps, size, mediaVariant],
  );

  const baseClass = useMemo(
    () => cn(styles.base(), classNames?.base, className),
    [styles, classNames?.base, className],
  );

  return (
    <EmptyStateContext.Provider value={contextValue}>
      <div
        ref={ref}
        className={baseClass}
        data-align={align}
        data-slot="empty-state"
        data-variant={variant}
        {...rest}
      >
        {children ?? (
          <>
            {icon !== undefined && <EmptyStateMedia>{icon}</EmptyStateMedia>}
            {(title !== undefined || description !== undefined) && (
              <EmptyStateHeader>
                {title !== undefined && <EmptyStateTitle>{title}</EmptyStateTitle>}
                {description !== undefined && (
                  <EmptyStateDescription>{description}</EmptyStateDescription>
                )}
              </EmptyStateHeader>
            )}
            {action !== undefined && <EmptyStateActions>{action}</EmptyStateActions>}
          </>
        )}
      </div>
    </EmptyStateContext.Provider>
  );
});

EmptyStateRoot.displayName = 'IdeasUI.EmptyState';

export type EmptyStateComponent = typeof EmptyStateRoot & {
  Media: typeof EmptyStateMedia;
  Header: typeof EmptyStateHeader;
  Title: typeof EmptyStateTitle;
  Description: typeof EmptyStateDescription;
  Actions: typeof EmptyStateActions;
};

export const EmptyState = Object.assign(EmptyStateRoot, {
  Media: EmptyStateMedia,
  Header: EmptyStateHeader,
  Title: EmptyStateTitle,
  Description: EmptyStateDescription,
  Actions: EmptyStateActions,
}) as EmptyStateComponent;
