import type { ProgressBarTrackProps } from './progress-bar.types';

import { forwardRef, memo } from 'react';
import { cn } from '@ideasui/utils';

import { useProgressBarStylesContext } from './progress-bar-context';

export const ProgressBarTrack = memo(
  forwardRef<HTMLDivElement, ProgressBarTrackProps>(({ className, ...rest }, ref) => {
    const { styles, classNames, slotProps } = useProgressBarStylesContext('ProgressBarTrack');

    return (
      <div
        ref={ref}
        data-slot="progress-bar-track"
        {...slotProps?.track}
        {...rest}
        className={cn(styles.track(), classNames?.track, slotProps?.track?.className, className)}
      />
    );
  }),
);

ProgressBarTrack.displayName = 'IdeasUI.ProgressBarTrack';
