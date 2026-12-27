import type { ProgressBarProps, ProgressBarRenderState } from './progress-bar.types';
import type {
  ProgressBarStateContextValue,
  ProgressBarStylesContextValue,
} from './progress-bar-context';
import type { ReactElement, ReactNode } from 'react';

import { forwardRef, useMemo } from 'react';
import { ProgressBar as AriaProgressBar } from 'react-aria-components';
import { progressBar } from '@ideasui/theme/recipes';
import { cn } from '@ideasui/utils';

import { ProgressBarStateContext, ProgressBarStylesContext } from './progress-bar-context';
import { ProgressBarHeader } from './progress-bar-header';
import { ProgressBarIndicator } from './progress-bar-indicator';
import { ProgressBarLabel } from './progress-bar-label';
import { ProgressBarTrack } from './progress-bar-track';
import { ProgressBarValue } from './progress-bar-value';

interface ProgressBarBodyProps {
  readonly percentage?: number;
  readonly valueText?: string;
  readonly isIndeterminate: boolean;
  readonly label?: ReactNode;
  readonly showValueLabel: boolean;
  readonly children?: ProgressBarProps['children'];
}

function ProgressBarBody({
  percentage,
  valueText,
  isIndeterminate,
  label,
  showValueLabel,
  children,
}: Readonly<ProgressBarBodyProps>): ReactElement {
  const stateContextValue = useMemo<ProgressBarStateContextValue>(
    () => ({
      percentage,
      valueText,
      isIndeterminate,
    }),
    [percentage, valueText, isIndeterminate],
  );

  const showHeader = label !== undefined || (showValueLabel && !isIndeterminate);

  return (
    <ProgressBarStateContext.Provider value={stateContextValue}>
      {typeof children === 'function'
        ? children({
            percentage,
            valueText,
            isIndeterminate,
          } satisfies ProgressBarRenderState)
        : (children ?? (
            <>
              {showHeader ? (
                <ProgressBarHeader>
                  {label !== undefined && <ProgressBarLabel>{label}</ProgressBarLabel>}
                  {showValueLabel ? <ProgressBarValue /> : null}
                </ProgressBarHeader>
              ) : null}
              <ProgressBarTrack>
                <ProgressBarIndicator />
              </ProgressBarTrack>
            </>
          ))}
    </ProgressBarStateContext.Provider>
  );
}

const ProgressBarRoot = forwardRef<HTMLDivElement, ProgressBarProps>((props, ref) => {
  const {
    label,
    showValueLabel = false,
    color = 'primary',
    variant = 'solid',
    size = 'md',
    radius = 'full',
    isIndeterminate = false,
    className,
    classNames,
    slotProps,
    children,
    ...rest
  } = props;

  const styles = useMemo(
    () => progressBar({ color, variant, size, radius, isIndeterminate }),
    [color, variant, size, radius, isIndeterminate],
  );

  const stylesContextValue = useMemo<ProgressBarStylesContextValue>(
    () => ({ styles, classNames, slotProps }),
    [styles, classNames, slotProps],
  );

  const baseClass = useMemo(
    () => cn(styles.base(), classNames?.base, className),
    [styles, classNames?.base, className],
  );

  return (
    <ProgressBarStylesContext.Provider value={stylesContextValue}>
      <AriaProgressBar
        ref={ref}
        className={baseClass}
        data-color={color}
        data-indeterminate={isIndeterminate || undefined}
        data-slot="progress-bar"
        data-variant={variant}
        isIndeterminate={isIndeterminate}
        {...rest}
      >
        {({ percentage, valueText, isIndeterminate: ariaIndeterminate }) => (
          <ProgressBarBody
            isIndeterminate={ariaIndeterminate}
            label={label}
            percentage={percentage}
            showValueLabel={showValueLabel}
            valueText={valueText}
          >
            {children}
          </ProgressBarBody>
        )}
      </AriaProgressBar>
    </ProgressBarStylesContext.Provider>
  );
});

ProgressBarRoot.displayName = 'IdeasUI.ProgressBar';

export type ProgressBarComponent = typeof ProgressBarRoot & {
  Header: typeof ProgressBarHeader;
  Label: typeof ProgressBarLabel;
  Value: typeof ProgressBarValue;
  Track: typeof ProgressBarTrack;
  Indicator: typeof ProgressBarIndicator;
};

export const ProgressBar = Object.assign(ProgressBarRoot, {
  Header: ProgressBarHeader,
  Label: ProgressBarLabel,
  Value: ProgressBarValue,
  Track: ProgressBarTrack,
  Indicator: ProgressBarIndicator,
}) as ProgressBarComponent;
