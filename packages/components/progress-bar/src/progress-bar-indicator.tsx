import type { ProgressBarIndicatorProps } from './progress-bar.types';
import type { CSSProperties } from 'react';

import { forwardRef, memo, useMemo } from 'react';
import { cn } from '@ideasui/utils';

import { useProgressBarStateContext, useProgressBarStylesContext } from './progress-bar-context';

export const ProgressBarIndicator = memo(
  forwardRef<HTMLDivElement, ProgressBarIndicatorProps>(({ className, style, ...rest }, ref) => {
    const { styles, classNames, slotProps } = useProgressBarStylesContext('ProgressBarIndicator');
    const { percentage, isIndeterminate } = useProgressBarStateContext('ProgressBarIndicator');

    const indicatorStyle = useMemo<CSSProperties | undefined>(() => {
      const merged = slotProps?.indicator?.style
        ? { ...slotProps.indicator.style, ...style }
        : style;

      if (isIndeterminate) {
        return merged;
      }

      const clamped = Math.max(0, Math.min(100, percentage ?? 0));
      const transform = `scaleX(${clamped / 100})`;

      return merged ? { ...merged, transform } : { transform };
    }, [isIndeterminate, percentage, style, slotProps?.indicator?.style]);

    return (
      <div
        ref={ref}
        aria-hidden="true"
        data-indeterminate={isIndeterminate || undefined}
        data-slot="progress-bar-indicator"
        {...slotProps?.indicator}
        {...rest}
        className={cn(
          styles.indicator(),
          classNames?.indicator,
          slotProps?.indicator?.className,
          className,
        )}
        style={indicatorStyle}
      />
    );
  }),
);

ProgressBarIndicator.displayName = 'IdeasUI.ProgressBarIndicator';
